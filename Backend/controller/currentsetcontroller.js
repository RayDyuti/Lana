import {getDB} from '../utils/databaseUtil.js'
import sharedList from "../sharedcurrentset.js";


async function FetchDataFromCurrentSet() {
  try {
    const db = getDB();

    const currentSetCollection = db.collection('CurrentSet');
    const count = await currentSetCollection.countDocuments();
    console.log("Number of documents in the collection:", count);

    const currentSetData = await currentSetCollection.find().toArray();

    sharedList.length = 0;

    currentSetData.forEach((item) => sharedList.push(item));

    console.log('Data fetched successfully from CurrentSet and stored in the global shared list.');

    const deleteResult = await currentSetCollection.deleteMany({});
    console.log(`${deleteResult.deletedCount} documents deleted from CurrentSet.`);
    console.log(sharedList);

  } catch (error) {
    console.error('Error fetching or deleting data from CurrentSet:', error.message);
    res.status(500).send('Internal Server Error');
  }
}

export default FetchDataFromCurrentSet;