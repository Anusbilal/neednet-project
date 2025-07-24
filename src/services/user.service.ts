import { collection, getDocs } from "firebase/firestore";
import db from "../firebase";

export const fetchUsers = async () => {
    const querySnapshot = await getDocs(collection(db, "users"));
    const items = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }));

    return items;
};
