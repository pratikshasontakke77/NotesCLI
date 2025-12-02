export const listNotes = (notes) => {
    notes?.forEach(({id, content, tags}) => {
        console.log(`ID: ${id}`);
        console.log(`Content: ${content}`);
        console.log(`Tags: ${tags.join(", ")}`);
        console.log('\n')
    });
    
};