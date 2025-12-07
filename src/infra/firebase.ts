import admin from 'firebase-admin';
import config from '../config';

let db: admin.firestore.Firestore;

export const initializeFirebase = () => {
  if (admin.apps.length > 0) {
    return admin.firestore();
  }

  try {
    if (config.firebase.private_key && config.firebase.client_email) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: config.firebase.project_id,
          clientEmail: config.firebase.client_email,
          privateKey: config.firebase.private_key.replace(/\\n/g, '\n'),
        }),
      });
      console.log('Firebase initialized');
    }

    db = admin.firestore();

    db.settings({
      ignoreUndefinedProperties: true,
    });

    return db;
  } catch (error) {
    console.log('Firebase connecting error!');
    console.log(error);
    process.exit(1);
  }
};

export const getFirestore = () => {
  if (!db) {
    db = initializeFirebase();
  }
  return db;
};

export const getFieldValue = () => admin.firestore.FieldValue;
export const getTimestamp = () => admin.firestore.Timestamp;
