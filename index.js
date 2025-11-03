// res5-mobile/index.js

import { AppRegistry } from 'react-native';
import App from './App'; // यह आपकी नई App.jsx फाइल को इंपोर्ट करेगा
import { name as appName } from './app.json'; // यह app.json से ऐप का नाम लेगा

// मुख्य कंपोनेंट को रजिस्टर करें ताकि OS उसे लोड कर सके
AppRegistry.registerComponent(appName, () => App);