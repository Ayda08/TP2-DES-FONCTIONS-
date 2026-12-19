const notes = [12, 8, 15, 6, 18, 10, 14];
const calculerMoyenne=function(notes){
      let somme=0;
      for(let i=0;i<notes.length;i++){
        somme+=notes[i];
      }
      return somme/notes.length;
}
console.log(calculerMoyenne(notes));

const estAdmis=(notes)=>notes>=10;
console.log(estAdmis(12));
console.log(estAdmis(8));
console.log(estAdmis(15));
console.log(estAdmis(6));
console.log(estAdmis(18));
console.log(estAdmis(10));
console.log(estAdmis(14));

const notesAdmis=notes.filter((notes) =>notes>=10);
console.log(notesAdmis);
 
const nouvellesNotes=notes.map((notes)=>Math.min(notes+1,20));
console.log(nouvellesNotes);

notes.forEach((note) => console.log(note));