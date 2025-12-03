import * as SQLite from 'expo-sqlite';

export async function init() {
  const db = await SQLite.openDatabaseAsync('places.db');
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS places (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      imageUri TEXT,
      address TEXT,
      latitude REAL,
      longitude REAL
    );
  `);
  return db;
}

export async function insertPlace(placeData) {
    try {
      const db = await SQLite.openDatabaseAsync('places.db');
  
      console.log("INSERT ARGS:", [
        placeData.title,
        placeData.imageUri,
        placeData.address,
        placeData.location.latitude,
        placeData.location.longitude
      ]);
  
      const result = await db.execAsync([
        {
          sql: `INSERT INTO places (title, imageUri, address, latitude, longitude) VALUES (?, ?, ?, ?, ?);`,
          args: [
            placeData.title,
            placeData.imageUri,
            placeData.address,
            placeData.location.latitude,
            placeData.location.longitude
          ]
        }
      ]);
  
      console.log("DB Insert Result:", result); // ✅ now this will log
  
      return result[0]?.lastInsertRowId;
    } catch (err) {
      console.error("DB insert error:", err);
    }
  }

  
export async function fetchPlaces() {
  const db = await SQLite.openDatabaseAsync('places.db');
  return await db.execAsync('SELECT * FROM places');
}