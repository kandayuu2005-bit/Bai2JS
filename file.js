const dImg = document.querySelector('.div');
const diImg = document.querySelector('.divCh');
((dImg, diImg) => {
    let imgS = [
        "Allen_Walker.jpg",
        "Futura_Nimura1.jpg",
        "Katakuri.jpg"
    ];
    // const divI = document.createElement("div");
    const diN = document.createElement("div");
    diImg.appendChild(diN);

    for(var i = 0; i < imgS.length; i++){
        const img = document.createElement("img");

        img.src = imgS[i];

        let al;
        if(i < 2){
            al = imgS[i].replace("_", " ");
            al = al.replace(".jpg", "");
        }else{
            al = imgS[i].replace(".jpg", "");
        }
        img.alt = "His name is " + al + "!";
        // divI.appendChild(img);
        dImg.appendChild(img);

        img.addEventListener(
            'mouseenter',
            ((e)=>{
                diN.style.background = `url(${img.src})`;
                diN.style.backgroundSize = 'cover';
                diN.style.backgroundPosition = 'center';
            })
        );
        img.addEventListener(
            'mouseleave',
            ((e)=>{
                diN.style.background = 'black';
            })
        );
    }
})(dImg, diImg);






