/* /public/firebase-messaging-sw.js */
importScripts('https://www.gstatic.com/firebasejs/10.14.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.0/firebase-messaging-compat.js');

// Inicializa Firebase (usa exactamente tu configuración)
firebase.initializeApp({
    apiKey: "AIzaSyCiyBB4siVl7LCbldM2VhZPYMJtOrAtMCI",
    authDomain: "smart-routes-7e2b6.firebaseapp.com",
    projectId: "smart-routes-7e2b6",
    storageBucket: "smart-routes-7e2b6.firebasestorage.app",
    messagingSenderId: "1006350810893",
    appId: "1:1006350810893:web:fd3a0da69095bcfedefa44",
    measurementId: "G-KZRCP1JE5T"
});

// Inicializa Firebase Messaging
const messaging = firebase.messaging();

// No es necesario registrar onBackgroundMessage ni mostrar notificaciones manualmente.
// Firebase Cloud Messaging se encargará automáticamente de:
// - Mostrar la notificación cuando llegue un mensaje con "notification" o "webpush.notification"
// - Usar el icono y badge especificados en el payload
// - Abrir la URL definida en "fcmOptions.link" al hacer clic en la notificación
