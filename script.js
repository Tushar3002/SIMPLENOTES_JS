const main=document.getElementById("main")
const btn=document.getElementById("add-btn")

btn.addEventListener("click",()=>{AddNote()})

function AddNote(){
    const note=document.createElement("div");
    note.classList.add("note")
    note.innerHTML=`
        <div class="tool">
                <i class="save fas fa-save"></i>
                <i class="trash fas fa-trash"></i>
            </div>
            <textarea></textarea>`;


    const save=note.querySelector(".save")
    const trash=note.querySelector(".trash")
    const textarea=note.querySelector("textarea")
    
    save.addEventListener("click",saveNote)
    textarea.addEventListener("click",saveNote)
    trash.addEventListener("click",()=>{
        note.remove()
        saveNote()
    })

    main.appendChild(note);
}

function saveNote(){
    const notes=document.querySelectorAll(".note textarea")
    const data=Array.from(notes).map(note=>note.value);
    console.log(notes,data)

    if(data.length===0){
        localStorage.removeItem("notes")
    }else{
        localStorage.setItem("notes",JSON.stringify(data))
    }
}


function loadNotes(){
    const lsNotes=JSON.parse(localStorage.getItem("notes"))

    if(lsNotes!==null){
        lsNotes.forEach(noteText=>{
            AddNote();

            const notes=document.querySelectorAll(".note textarea")
            const lastNote=notes[notes.length-1];
            lastNote.value=noteText;
        })
    }
}

loadNotes()