import { getDB, saveDB, insertDB } from "./db.js";

export const newNote = async (note, tags) => {
    const newNote ={
        tags,
        content: note,
        id: Date.now()
    }

    await insertDB(newNote);
    return newNote;   
}

export const getAllNotes = async () => {
    const {notes} = await getDB();
    return notes;
}

export const findNote = async(query)=>{
    const {notes} = await getDB();
    return notes?.filter(note => note.content.toLowerCase().includes(query.toLowerCase()));

}

export const removeNote = async(id)=>{
    const {notes} = await getDB();
    const matchingNote = notes.find(note => note.id === id);
    if(matchingNote){
        const newNotes = notes.filter(note => note.id !== id);
        await saveDB({ newNotes });
        return id;
    }
}

export const removeAllNotes = ()=>saveDB({notes:[]})