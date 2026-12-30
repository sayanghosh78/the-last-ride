import './style.css';
import { DarjeelingGame } from './game/Game.js';

const canvas = document.getElementById('game-canvas');
const hudRoot = document.getElementById('hud-root');

new DarjeelingGame(canvas, hudRoot);
