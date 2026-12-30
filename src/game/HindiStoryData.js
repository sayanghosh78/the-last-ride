// Natural conversational Hindi (Devanagari + Hinglish) + English subtitle pairs
// for THE LAST RIDE — Chapter 01, plus companion schedules and unique event IDs.

export const HINDI_DIALOGUES = {
  // Mission 01 — The Phone Call
  M01_opening: [
    { speaker: 'narrator', hi: 'रात की बारिश... कोलकाता के कमरे में फ़ोन बजता है। समीर कॉलिंग।', en: 'Rain taps against the Kolkata window. A phone rings: Samir Calling.' },
    { speaker: 'samir',    hi: 'भाई... तू यकीन नहीं करेगा मैंने क्या ढूँढ़ निकाला है!', en: "Bhai... you're not going to believe what I found!" },
    { speaker: 'arjun',    hi: 'अरे रात के बारह बजे हैं समीर, क्या हो गया भाई?', en: "It's midnight, Samir. What's wrong?" },
    { speaker: 'samir',    hi: 'अंकल के पुराने गैराज में कुछ मिला है। तू बस दार्जिलिंग आ जा भाई।', en: "I found something in Uncle's old garage. Just come back to Darjeeling." },
    { speaker: 'arjun',    hi: 'ठीक है समीर... मैं आ रहा हूँ।', en: "Alright Samir... I'm coming." },
  ],
  M01_complete: [
    { speaker: 'narrator', hi: 'द लास्ट राइड — चैप्टर वन: घर वापसी का सफ़र।', en: 'The Last Ride — Chapter 01: The Road Back Home.' },
  ],

  // Mission 02 — Back to Darjeeling (Solo)
  M02_opening: [
    { speaker: 'arjun', hi: 'पाँच साल हो गए... लेकिन पहाड़ों की खुशबू बिल्कुल वैसी ही है।', en: 'Five years... and the mountain air still smells the same.' },
  ],
  M02_complete: [
    { speaker: 'teaSeller', hi: 'अरे! रोहन दा का बेटा अर्जुन ना? कितने साल बाद आया है!', en: "Arey! Rohan da's son Arjun? Back after so many years!" },
    { speaker: 'arjun',     hi: 'आपने मेरे पापा को याद रखा है?', en: 'You remember my father?' },
    { speaker: 'teaSeller', hi: 'उन्हें कौन भूल सकता है बेटा। पहले गरम चाय पी ले।', en: 'Who could forget him, son? Have hot tea first.' },
  ],

  // Mission 03 — The Old Garage
  M03_opening: [
    { speaker: 'samir', hi: 'अबे अर्जुन! कितने साल बाद आया है भाई? मुझे तो लगा तू हमें भूल ही गया!', en: 'Hey Arjun! After so many years, brother? I thought you forgot us!' },
    { speaker: 'arjun', hi: 'ऐसा कुछ नहीं है भाई... बस ज़िंदगी थोड़ी उलझ गई थी।', en: "Nothing like that, brother... life just got tangled up." },
    { speaker: 'samir', hi: 'चल, पहले अंदर आ। तेरे लिए कुछ दिखाना है।', en: 'Come inside first. I have something to show you.' },
  ],
  M03_complete: [
    { speaker: 'arjun', hi: 'ये... ये तो पापा का हेलमेट है! और इस डिब्बे में फोटो किसकी है?', en: "This is Dad's helmet! And whose photo is inside this box?" },
    { speaker: 'samir', hi: 'ये दूसरा चेहरा फटा हुआ है भाई। चल, पहले माया को दिखाते हैं।', en: 'The second face is torn, bro. Let us show Maya first.' },
  ],

  // Mission 04 — The Photograph
  M04_opening: [
    { speaker: 'arjun', hi: 'दार्जिलिंग की ये पुरानी गलियाँ... हर मोड़ पर पापा की याद आती है।', en: 'These old Darjeeling lanes... every bend reminds me of Dad.' },
  ],
  M04_complete: [
    { speaker: 'maya',  hi: 'ये जगह तो मैंने देखी है! पुराने टी एस्टेट के पास है।', en: "I've seen this place! It's near the old tea estate." },
    { speaker: 'arjun', hi: 'क्या तुम हमें वहाँ ले चलोगी माया?', en: 'Will you take us there, Maya?' },
    { speaker: 'maya',  hi: 'बिल्कुल। चलो कल सुबह चलते हैं, रात में रास्ता ठीक नहीं।', en: 'Of course. Tomorrow morning—roads are risky tonight.' },
  ],

  // Mission 05 — A Familiar Face (+ Tea Stall Social Hangout!)
  M05_opening: [
    { speaker: 'samir', hi: 'भाई, पहले चाय पीते हैं। उसके बाद दुनिया बचाना!', en: 'Bro, let us drink tea first. Save the world later!' },
    { speaker: 'arjun', hi: 'तू कभी नहीं सुधरेगा समीर!', en: 'You will never change, Samir!' },
    { speaker: 'maya',  hi: 'तुम दोनों की दोस्ती देखकर लगता है जैसे कभी अलग हुए ही नहीं।', en: 'Seeing your friendship, it feels like you were never apart.' },
  ],
  M05_complete: [
    { speaker: 'shopkeeper', hi: 'ये आदमी तो रोहन के साथ काम करता था बेटा। ये लो पुराना पता।', en: 'This man used to work with Rohan, son. Here is the old address.' },
  ],

  // Mission 06 — Roads of Memory (Samir joins + Flashback)
  M06_opening: [
    { speaker: 'rohan', hi: 'बेटा, पहाड़ों पर कभी जल्दी मत करना। यहाँ हर मोड़ पर कुछ नया सीखने को मिलता है।', en: 'Son, never rush on mountain roads. Every turn teaches you something new.' },
    { speaker: 'arjun', hi: 'बतासिया लूप... आज भी पापा की वो बात कानों में गूँजती है।', en: "Batasia Loop... Dad's words still echo right in my ears." },
  ],
  M06_complete: [
    { speaker: 'arjun', hi: 'समीर! दीवार पर ये निशान देख... बिल्कुल फोटो जैसा ही है!', en: 'Samir! Look at that mark on the wall... it matches the photo!' },
  ],

  // Mission 07 — The Tea Estate (Samir & Maya join!)
  M07_opening: [
    { speaker: 'worker', hi: 'रोहन बाबू अक्सर यहाँ आते थे। वो कुछ बहुत ज़रूरी ढूँढ़ रहे थे।', en: 'Rohan babu often came here. He was searching for something very important.' },
  ],
  M07_complete: [
    { speaker: 'arjun', hi: 'उनकी डायरी का एक फटा पन्ना मिला है... ऊपर वाले पुराने शेल्टर का ज़िक्र है।', en: 'Found a torn diary page... it mentions the old shelter above.' },
  ],

  // Mission 08 — The Missing Diary
  M08_opening: [
    { speaker: 'samir', hi: 'अबे देख! अलमारी के पीछे ये छोटा सा लॉकर छुपा है!', en: 'Whoa look! There is a small hidden locker behind the shelf!' },
  ],
  M08_complete: [
    { speaker: 'arjun', hi: 'ये कैसेट... इस पर लिखा है: अर्जुन के लिए। पापा, ये क्यों छुपाया था?', en: "This cassette says: For Arjun. Dad, why did you hide this?" },
  ],

  // Mission 09 — Into the Fog
  M09_opening: [
    { speaker: 'arjun', hi: 'इतनी घनी धुंध... हेडलाइट ऑन रखनी पड़ेगी और बहुत संभलकर चलना होगा।', en: 'So much fog... need the headlight on and ride super careful.' },
  ],
  M09_complete: [
    { speaker: 'arjun', hi: 'दूसरी फोटो मिल गई। पीछे लिखा है: पूरा सच जानने से पहले किसी पर भरोसा मत करना।', en: 'Found the second photo. Back says: Trust no one until you know the whole story.' },
  ],

  // Mission 10 — The Old Police Station
  M10_opening: [
    { speaker: 'arjun',     hi: 'इंस्पेक्टर साहब, मुझे सच जानना है। मेरे पापा के साथ उस रात क्या हुआ था?', en: 'Inspector, I need the truth. What happened to my father that night?' },
    { speaker: 'inspector', hi: 'वो केस सालों पहले बंद हो चुका है अर्जुन।', en: 'That case was closed years ago, Arjun.' },
  ],
  M10_complete: [
    { speaker: 'inspector', hi: 'रोहन उस रात किसी बहुत बड़ी गड़बड़ की जाँच कर रहा था... और वो अकेला नहीं था।', en: 'Rohan was investigating something big that night... and he was not alone.' },
  ],

  // Mission 11 — The Secret Recording
  M11_opening: [
    { speaker: 'rohan', hi: 'अर्जुन, अगर तू ये सुन रहा है... तो शायद सच जानने का वक्त आ गया है।', en: "Arjun, if you're hearing this... maybe the time has come to know the truth." },
    { speaker: 'rohan', hi: 'कभी-कभी सच, सफ़र से ज़्यादा मुश्किल होता है बेटा।', en: 'Sometimes the truth is harder than the journey, son.' },
  ],
  M11_complete: [
    { speaker: 'samir', hi: 'भाई, अब हम बहुत करीब हैं। ऊपर वाले गाँव चलते हैं!', en: 'Brother, we are so close now. Let us head to the upper village!' },
  ],

  // Mission 12 — The Mountain Village
  M12_opening: [
    { speaker: 'mechanic', hi: 'तेरे पापा वैसे नहीं थे जैसा लोग समझते थे। वो किसी की जान बचाना चाहते थे।', en: 'Your father was not who people thought. He was trying to protect someone.' },
  ],
  M12_complete: [
    { speaker: 'arjun', hi: 'इस पुराने रजिस्टर में टूटे पुल के पार वाले शेल्टर का पता है।', en: 'This old logbook has the address of the shelter past the broken bridge.' },
  ],

  // Mission 13 — The Broken Bridge (Samir joins!)
  M13_opening: [
    { speaker: 'samir', hi: 'अरे भाई, पुल तो टूट चुका है! चलो ऊपर वाले कच्चे रास्ते से निकलते हैं।', en: 'Bro, the bridge is broken! Let us take the upper dirt trail.' },
  ],
  M13_complete: [
    { speaker: 'arjun', hi: 'वो देखो! धुंध के बीच पापा का पुराना शेल्टर दिख रहा है।', en: "Look there! Dad's old shelter is right through the mist." },
  ],

  // Mission 14 — A Father's Promise (+ Bonfire Camp!)
  M14_opening: [
    { speaker: 'rohan', hi: 'मेरे प्यारे अर्जुन, डर को कभी अपना रास्ता तय मत करने देना। घर हमेशा इंतज़ार करेगा।', en: 'My dear Arjun, never let fear choose your path. Home will always wait.' },
    { speaker: 'samir', hi: 'आग जला लेते हैं भाई। आज की रात यहीं पहाड़ों के नीचे बिताते हैं।', en: 'Let us light the bonfire, bro. Spend tonight under the mountain sky.' },
    { speaker: 'maya',  hi: 'कितना शांत है न... तारे, ठंडी हवा, और ये दोस्ती।', en: 'So peaceful, right... stars, cold wind, and this friendship.' },
  ],
  M14_complete: [
    { speaker: 'maya', hi: 'अर्जुन! फोटो वाले इंसान का नाम पता चल गया... आज रात हाइवे वाले मोड़ पर मिलो!', en: 'Arjun! I found out who is in the photo... meet me at the highway bend tonight!' },
  ],

  // Mission 15 — The Night Ride (Solo!)
  M15_opening: [
    { speaker: 'arjun', hi: 'घनी रात, बारिश, और बिजली... बस ये हेडलाइट ही मेरा सहारा है।', en: 'Deep night, rain, and thunder... only this headlight guides me.' },
  ],
  M15_complete: [
    { speaker: 'arjun', hi: 'ज़मीन पर ताज़े टायर के निशान हैं! कोई अभी-अभी यहाँ से गया है।', en: 'Fresh tyre tracks on the floor! Someone just left from here.' },
  ],

  // Mission 16 — The Last Clue
  M16_opening: [
    { speaker: 'arjun', hi: 'इस लिफ़ाफ़े पर लिखा है: जहाँ सूरज पहाड़ों से मिलता है।', en: 'On this envelope it reads: Where the sun meets the mountains.' },
    { speaker: 'maya',  hi: 'टाइगर हिल!', en: 'Tiger Hill!' },
  ],
  M16_complete: [
    { speaker: 'samir', hi: 'सुबह होने वाली है भाई। चल, टाइगर हिल पहुँचते हैं!', en: 'Sunrise is near, brother. Let us reach Tiger Hill!' },
  ],

  // Mission 17 — Where the Sun Meets the Mountains (Friends meet!)
  M17_opening: [
    { speaker: 'tenzing', hi: 'तुम बिल्कुल अपने पापा जैसे लगते हो। मेरा नाम तेनज़िंग है।', en: 'You look just like your father. My name is Tenzing.' },
    { speaker: 'arjun',   hi: 'क्या आप ही उस फोटो में पापा के साथ थे?', en: 'Were you the one beside my father in that photo?' },
  ],
  M17_complete: [
    { speaker: 'tenzing', hi: 'तेरे पापा तुझे छोड़कर नहीं गए बेटा... वो बस तेरे अच्छे भविष्य के लिए लड़े थे।', en: 'Your father did not leave you, son... he fought for your future.' },
  ],

  // Mission 18 — The Truth
  M18_opening: [
    { speaker: 'tenzing', hi: 'उस रात भूस्खलन में रोहन ज़ख्मी हुए थे... पर वो ज़िंदा बचे थे। अनजान लोग उन्हें बाहर इलाज के लिए ले गए।', en: 'Rohan was injured in that landslide... but he survived. Strangers took him away for treatment.' },
    { speaker: 'arjun',   hi: 'मतलब... मेरे पापा शायद आज भी ज़िंदा हैं?', en: 'You mean... my father might still be alive?' },
    { speaker: 'tenzing', hi: 'पता नहीं बेटा... लेकिन मुझे पता है तलाश कहाँ से शुरू करनी है।', en: 'I do not know, son... but I know where the search must begin.' },
  ],
  M18_complete: [
    { speaker: 'arjun', hi: 'मैं आ रहा हूँ पापा। ये सफ़र अभी ख़त्म नहीं हुआ है!', en: "I'm coming, Dad. This journey isn't over yet!" },
    { speaker: 'samir', hi: 'तो भाई, आगे का प्लान क्या है?', en: 'So brother, what is the plan next?' },
    { speaker: 'arjun', hi: 'आगे का रास्ता। चलो निकलते हैं!', en: 'The road ahead. Let us ride!' },
  ],

  // Emergency Roadside Help Event
  EMERGENCY_HELP: [
    { speaker: 'arjun',    hi: 'भाई, घबराओ मत। मदद आ रही है!', en: "Brother, don't panic. Help is coming!" },
    { speaker: 'mechanic', hi: 'मेरा पैर... बहुत दर्द हो रहा है।', en: 'My leg... it hurts a lot.' },
    { speaker: 'arjun',    hi: 'हिलना मत, डॉक्टर अभी आते होंगे। मैं यहीं हूँ।', en: "Don't move, the doctor will be here soon. I'm right here." },
  ],

  // Exit-Town Chai & Gossip Stops
  CHAI_GOSSIP_GHOOM: [
    { speaker: 'teaSeller', hi: 'आओ भाई, बाइक साइड में लगाओ! घूम बाज़ार पार करके आए हो, गरम दार्जिलिंग चाय पी लो।', en: 'Come brother, park the bike! Crossing Ghoom Bazaar takes patience — have hot Darjeeling tea.' },
    { speaker: 'arjun',     hi: 'वाह दादा, मौसम एकदम ठंडा है। आगे का रास्ता कैसा है?', en: 'Oh Dada, the weather is freezing. How is the road ahead?' },
    { speaker: 'teaSeller', hi: 'आगे थोड़ा टूटा हुआ रास्ता है और तीखी चढ़ाई भी। तुम्हारे पापा भी यहीं रुक कर गप्प मारते थे!', en: 'Rough and broken patches ahead, and a steep climb. Your father used to stop right here to gossip too!' },
    { speaker: 'arjun',     hi: 'चाय शानदार थी दादा। शुक्रिया, अब निकलता हूँ।', en: 'The tea was amazing, Dada. Thanks, heading out now.' },
  ],
  CHAI_GOSSIP_DARJEELING: [
    { speaker: 'teaSeller', hi: 'अरे दार्जिलिंग टाउन कैसा लगा भाई? भीड़ तो वैसी ही है ना?', en: 'Hey, how was Darjeeling Town brother? Still as bustling as ever, right?' },
    { speaker: 'shopkeeper',hi: 'और सुनो — ऊपर टाइगर हिल के रास्ते में मौसम कभी भी बदल जाता है। मोमोज़ खा के जाओ!', en: 'And listen — weather near Tiger Hill turns in seconds. Have some hot momos before riding!' },
    { speaker: 'arjun',     hi: 'हाँ काका, पुरानी यादें ताज़ा हो गईं। आज का सफ़र ख़ास है।', en: 'Yes Kaka, all the old memories came rushing back. Today’s ride is special.' },
    { speaker: 'teaSeller', hi: 'संभल के जाना बेटा, आगे रास्ता बहुत ऊँचा और टेढ़ा-मेढ़ा है!', en: 'Ride safe son, the road ahead climbs very high and twists sharply!' },
  ],
};

// Companion bike schedule matching user's exact specification
export const COMPANION_SCHEDULE = {
  M02: [],
  M05: ['maya'],
  M06: ['samir'],
  M07: ['samir', 'maya'],
  M13: ['samir'],
  M15: [],
  M17: ['samir', 'maya'],
  M18: ['samir', 'maya'],
};
