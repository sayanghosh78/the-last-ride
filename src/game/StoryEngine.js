import { MISSIONS, WEATHER_PRESETS, blendWeather } from './Chapter01Data.js';
import { HINDI_DIALOGUES, COMPANION_SCHEDULE } from './HindiStoryData.js';

export const MISSION_DURATION_SEC = 300; // ~5 minutes playable mission per chapter beat
export const AUTO_RIDE_DURATION_SEC = 6.0; // Bike start + automatic riding intro after cinematic

// Strict cinematic mission state machine — prevents duplicate / random triggers!
export const STORY_STATES = {
  FREE_ROAM: 'FREE_ROAM',
  MISSION_AVAILABLE: 'MISSION_AVAILABLE',
  MISSION_ACTIVE: 'MISSION_ACTIVE',
  MISSION_OBJECTIVE_COMPLETED: 'MISSION_OBJECTIVE_COMPLETED',
  CINEMATIC_PLAYING: 'CINEMATIC_PLAYING',
  AUTO_RIDE_INTRO: 'AUTO_RIDE_INTRO',
  DIALOGUE_PLAYING: 'DIALOGUE_PLAYING',
  INTERACTION_ACTIVE: 'INTERACTION_ACTIVE',
  MISSION_COMPLETED: 'MISSION_COMPLETED',
};

export class StoryEngine {
  constructor() {
    this.state = STORY_STATES.FREE_ROAM;
    this.missionIndex = 0;
    this.completedEvents = new Set(); // unique eventIds that have ALREADY played — NEVER replay!
    this.completedMissions = new Set();
    this._processingArrival = false;
    this.clues = new Map();
    this.dialogueQueue = [];
    this.activeLine = null;
    this.activeEventId = null;
    this.lineTimer = 0;
    this.shotCounter = 0;
    this.missionTimeLeft = MISSION_DURATION_SEC;
    this.autoRideTimer = 0;
    this._autoRidePendingOnEnd = false;

    this.onDialogueStart = null;
    this.onDialogueLine = null;
    this.onDialogueEnd = null;
    this.onAutoRideStart = null;
    this.onAutoRideEnd = null;
    this.onMissionComplete = null;
    this.onClueUnlocked = null;
    this.onStateChange = null;
  }

  _setState(next) {
    if (this.state === next) return;
    this.state = next;
    if (this.onStateChange) this.onStateChange(next);
  }

  reset() {
    this.state = STORY_STATES.FREE_ROAM;
    this.missionIndex = 0;
    this.completedEvents.clear();
    this.completedMissions.clear();
    this.clues.clear();
    this.dialogueQueue = [];
    this.activeLine = null;
    this.activeEventId = null;
    this.lineTimer = 0;
    this.shotCounter = 0;
    this._processingArrival = false;
    this.missionTimeLeft = MISSION_DURATION_SEC;
    this.autoRideTimer = 0;
    this._autoRidePendingOnEnd = false;
  }

  loadFromSave(saved) {
    this.missionIndex = Math.max(0, Math.min(MISSIONS.length - 1, saved.missionIndex || 0));
    this.completedEvents = new Set(saved.completedEvents || []);
    this.completedMissions = new Set(saved.completedMissions || []);
    this.missionTimeLeft = Number.isFinite(saved.missionTimeLeft)
      ? Math.max(15, Math.min(MISSION_DURATION_SEC, saved.missionTimeLeft))
      : MISSION_DURATION_SEC;
    this.autoRideTimer = 0;
    this._autoRidePendingOnEnd = false;
    this.clues.clear();
    if (Array.isArray(saved.clueIds)) {
      for (const id of saved.clueIds) {
        const m = MISSIONS.find((ms) => ms.clue && ms.clue.id === id);
        if (m) this.clues.set(id, m.clue);
      }
    }
    this._setState(STORY_STATES.MISSION_ACTIVE);
  }

  getSaveSlice() {
    return {
      missionIndex: this.missionIndex,
      completedEvents: Array.from(this.completedEvents),
      completedMissions: Array.from(this.completedMissions),
      clueIds: Array.from(this.clues.keys()),
      missionTimeLeft: Math.round(this.missionTimeLeft),
    };
  }

  currentMission() {
    return MISSIONS[this.missionIndex] || MISSIONS[MISSIONS.length - 1];
  }

  getCompanionsForCurrentMission() {
    const m = this.currentMission();
    return COMPANION_SCHEDULE[m.id] || [];
  }

  hasPlayedEvent(eventId) {
    return this.completedEvents.has(eventId);
  }

  _wrapHindi(prefixKey, mission, phase, fallbackLines, meta = {}) {
    const hiLines = HINDI_DIALOGUES[prefixKey];
    if (hiLines && hiLines.length) {
      return hiLines.map((ln, idx) => ({
        speaker: ln.speaker,
        textHi: ln.hi,
        textEn: ln.en,
        text: ln.hi,
        lineId: `${prefixKey}_${idx}`,
        meta: {
          missionId: mission?.id || 'EVENT',
          phase,
          overlayType: meta.overlayType || null,
          overlayTitle: meta.overlayTitle || '',
          overlaySub: meta.overlaySub || '',
          flashback: !!mission?.flashback,
          cassette: mission?.overlayType === 'cassette',
          hasDoc: !!(mission?.clue || ['letter', 'photo', 'note', 'diary', 'cassette'].includes(mission?.overlayType)),
          partnerKey: this._findPartner(hiLines),
        },
      }));
    }
    return (fallbackLines || []).map((ln, idx) => ({
      speaker: ln.speaker,
      textHi: ln.text,
      textEn: ln.text,
      text: ln.text,
      lineId: `${prefixKey}_${idx}`,
      meta: {
        missionId: mission?.id || 'EVENT',
        phase,
        overlayType: meta.overlayType || null,
        overlayTitle: meta.overlayTitle || '',
        overlaySub: meta.overlaySub || '',
        flashback: !!mission?.flashback,
        cassette: false,
        hasDoc: false,
        partnerKey: this._findPartner(fallbackLines),
      },
    }));
  }

  _findPartner(lines) {
    for (const ln of lines || []) {
      if (ln.speaker !== 'arjun' && ln.speaker !== 'narrator') return ln.speaker;
    }
    return 'samir';
  }

  // Trigger a unique story event ONLY if it hasn't played yet and nothing else is playing!
  triggerEventOnce(eventId, lines, startMeta = {}) {
    if (!eventId || this.completedEvents.has(eventId)) return false;
    if (this.activeLine !== null) return false; // Never overlap two story scenes!
    this.activeEventId = eventId;
    this.completedEvents.add(eventId);
    this.dialogueQueue = lines;
    this.shotCounter = 0;
    this._autoRidePendingOnEnd = !!startMeta.autoRideAfter;
    this._setState(startMeta.cinematic ? STORY_STATES.CINEMATIC_PLAYING : STORY_STATES.DIALOGUE_PLAYING);
    this._advanceNext();
    if (this.onDialogueStart) this.onDialogueStart(startMeta);
    return true;
  }

  startMission(idx, playOpening = true) {
    this.missionIndex = Math.max(0, Math.min(MISSIONS.length - 1, idx));
    this.missionTimeLeft = MISSION_DURATION_SEC;
    this.autoRideTimer = 0;
    const m = this.currentMission();
    const openEvt = `EVT_${m.id}_OPEN`;
    if (playOpening && !this.completedEvents.has(openEvt)) {
      const wrapped = this._wrapHindi(`${m.id}_opening`, m, 'opening', m.openingDialogue, {
        overlayType: m.overlayType || null,
        overlayTitle: m.overlayTitle || '',
        overlaySub: m.overlaySub || '',
      });
      this.triggerEventOnce(openEvt, wrapped, {
        cinematic: true,
        autoRideAfter: true,
        overlayType: m.overlayType || null,
      });
    } else {
      this._setState(STORY_STATES.MISSION_ACTIVE);
    }
  }

  triggerEmergencyHelp() {
    const evt = 'EVT_EMERGENCY_HELP';
    if (this.completedEvents.has(evt) || this.activeLine !== null) return false;
    const wrapped = this._wrapHindi('EMERGENCY_HELP', null, 'opening', [], {});
    return this.triggerEventOnce(evt, wrapped, { cinematic: true });
  }

  triggerTownChaiStop(zone) {
    if (!zone) return false;
    const evt = `EVT_CHAI_${zone.id}`;
    if (this.completedEvents.has(evt) || this.activeLine !== null) return false;
    const dlgKey = `CHAI_GOSSIP_${zone.id}`;
    const wrapped = this._wrapHindi(dlgKey, null, 'opening', [], {
      overlayType: 'note',
      overlayTitle: `${zone.name.toUpperCase()} · CHAI BREAK`,
      overlaySub: 'Sipping Darjeeling tea & chatting with locals',
    });
    return this.triggerEventOnce(evt, wrapped, {
      cinematic: true,
      autoRideAfter: true,
      isChaiStop: true,
      overlayType: 'tea',
    });
  }

  _beginAutoRideIntro() {
    this._autoRidePendingOnEnd = false;
    this.autoRideTimer = AUTO_RIDE_DURATION_SEC;
    this._setState(STORY_STATES.AUTO_RIDE_INTRO);
    if (this.onAutoRideStart) this.onAutoRideStart(AUTO_RIDE_DURATION_SEC);
  }

  finishAutoRideNow() {
    if (this.state !== STORY_STATES.AUTO_RIDE_INTRO) return false;
    this.autoRideTimer = 0;
    this._setState(STORY_STATES.MISSION_ACTIVE);
    if (this.onAutoRideEnd) this.onAutoRideEnd();
    return true;
  }

  isAutoRiding() {
    return this.state === STORY_STATES.AUTO_RIDE_INTRO;
  }

  _advanceNext() {
    if (this.dialogueQueue.length === 0) {
      const shouldAutoRide = this._autoRidePendingOnEnd;
      this._autoRidePendingOnEnd = false;
      this.activeLine = null;
      this.activeEventId = null;
      this.lineTimer = 0;
      if (this.onDialogueEnd) this.onDialogueEnd();
      if (shouldAutoRide) {
        this._beginAutoRideIntro();
      } else {
        this._setState(STORY_STATES.MISSION_ACTIVE);
      }
      return false;
    }
    this.activeLine = this.dialogueQueue.shift();
    const shotIdx = this.shotCounter++;
    this.lineTimer = Math.max(4.0, Math.min(9.0, 2.4 + this.activeLine.textHi.length * 0.06));
    if (this.onDialogueLine) {
      this.onDialogueLine(this.activeLine, this.dialogueQueue.length, shotIdx);
    }
    return true;
  }

  setCurrentLineDuration(sec) {
    if (this.activeLine && Number.isFinite(sec) && sec > 0.8) {
      this.lineTimer = sec;
    }
  }

  advanceLine() {
    if (!this.activeLine) return false;
    return this._advanceNext();
  }

  skipCinematic(suppressAutoRide = false) {
    if (this.state === STORY_STATES.AUTO_RIDE_INTRO) {
      this.finishAutoRideNow();
      return;
    }
    const shouldAutoRide = !suppressAutoRide && this._autoRidePendingOnEnd;
    this._autoRidePendingOnEnd = false;
    this.dialogueQueue = [];
    this.activeLine = null;
    this.activeEventId = null;
    this.lineTimer = 0;
    if (this.onDialogueEnd) this.onDialogueEnd();
    if (shouldAutoRide) {
      this._beginAutoRideIntro();
    } else {
      this._setState(STORY_STATES.MISSION_ACTIVE);
    }
  }

  isInDialogue() {
    return this.activeLine !== null;
  }

  isControlsLocked() {
    return (
      this.state === STORY_STATES.CINEMATIC_PLAYING ||
      this.state === STORY_STATES.AUTO_RIDE_INTRO ||
      this.state === STORY_STATES.DIALOGUE_PLAYING
    );
  }

  isCinematicPhase() {
    return this.state === STORY_STATES.CINEMATIC_PLAYING;
  }

  getWeatherForProgress(progress) {
    const idx = this.missionIndex;
    const curM = MISSIONS[idx];
    const nextM = MISSIONS[Math.min(MISSIONS.length - 1, idx + 1)];
    const prevTarget = idx === 0 ? 0 : MISSIONS[idx - 1].targetProgress;
    const span = Math.max(0.01, curM.targetProgress - prevTarget);
    const localT = Math.min(1, Math.max(0, (progress - prevTarget) / span));
    const blendT = localT > 0.65 ? (localT - 0.65) / 0.35 : 0;
    const a = WEATHER_PRESETS[curM.weather] || WEATHER_PRESETS.dawn;
    const b = WEATHER_PRESETS[nextM.weather] || a;
    return blendWeather(a, b, blendT);
  }

  // 5-minute mission pacing rule:
  // Every mission lasts ~5 minutes (300 s) of active riding/exploration before the next cinematic mission begins!
  // Riding past a road marker after 12 seconds will NEVER prematurely trigger the next cinematic.
  update(dt, progress, speedKmh = 0, forceInteract = false) {
    if (this.activeLine) {
      this.lineTimer -= dt;
      if (this.lineTimer <= 0) {
        this._advanceNext();
      }
      return null;
    }

    if (this.state === STORY_STATES.AUTO_RIDE_INTRO) {
      this.autoRideTimer = Math.max(0, this.autoRideTimer - dt);
      if (this.autoRideTimer <= 0) {
        this.finishAutoRideNow();
        return { autoRiding: false, autoTimeLeft: 0 };
      }
      return {
        autoRiding: true,
        autoTimeLeft: this.autoRideTimer,
        autoElapsed: AUTO_RIDE_DURATION_SEC - this.autoRideTimer,
      };
    }

    const m = this.currentMission();
    if (this.completedMissions.has(m.id)) return null;

    if (this.state === STORY_STATES.MISSION_ACTIVE) {
      this.missionTimeLeft = Math.max(0, this.missionTimeLeft - dt);
    }

    const atDestination = Math.abs(progress - m.targetProgress) < 0.022;
    const canEarlyComplete = atDestination && forceInteract && this.missionTimeLeft <= MISSION_DURATION_SEC * 0.25;
    const timeComplete = this.missionTimeLeft <= 0;

    if ((timeComplete || canEarlyComplete) && !this._processingArrival) {
      this._processingArrival = true;
      this._setState(STORY_STATES.MISSION_OBJECTIVE_COMPLETED);
      this.completedMissions.add(m.id);

      if (m.clue && !this.clues.has(m.clue.id)) {
        this.clues.set(m.clue.id, m.clue);
        if (this.onClueUnlocked) this.onClueUnlocked(m.clue, m);
      }

      const completed = m;
      const isFinal = this.missionIndex >= MISSIONS.length - 1;
      const compEvt = `EVT_${m.id}_COMPLETE`;
      const compLines = this._wrapHindi(`${m.id}_complete`, m, 'complete', m.completeDialogue);

      if (!isFinal) {
        this.missionIndex++;
        this.missionTimeLeft = MISSION_DURATION_SEC;
        const nextM = this.currentMission();
        const openLines = this._wrapHindi(`${nextM.id}_opening`, nextM, 'opening', nextM.openingDialogue, {
          overlayType: nextM.overlayType || null,
          overlayTitle: nextM.overlayTitle || '',
          overlaySub: nextM.overlaySub || '',
        });
        this.completedEvents.add(`EVT_${nextM.id}_OPEN`);
        this.triggerEventOnce(compEvt, [...compLines, ...openLines], {
          cinematic: true,
          autoRideAfter: true,
          overlayType: nextM.overlayType || null,
        });
        if (this.onMissionComplete) this.onMissionComplete(completed, nextM, false);
      } else {
        this.triggerEventOnce(compEvt, compLines, { cinematic: true, autoRideAfter: false });
        if (this.onMissionComplete) this.onMissionComplete(completed, null, true);
      }
      this._processingArrival = false;
      return { completed, isFinal, atDestination: true };
    }

    const canFinishEarlyPrompt = atDestination && this.missionTimeLeft <= MISSION_DURATION_SEC * 0.25 && speedKmh < 16;
    return {
      atDestination,
      needsSlowDown: canFinishEarlyPrompt,
      missionTimeLeft: this.missionTimeLeft,
    };
  }
}
