function fun(image,productname,price){

   
   let oldPopup = document.getElementsByClassName('centerdiv')[0];
   if (oldPopup){
    oldPopup.remove();
   }


    var main = document.createElement("div");
    main.setAttribute('class','centerdiv');
    document.getElementsByTagName("body")[0].appendChild(main)

    var sub = document.createElement("div");
    sub.setAttribute('class','subdiv');
    main.appendChild(sub);
    
    var close = document.createElement("a");
    close.setAttribute('class','close');
    close.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="svg" viewBox="0 0 16 16">
  <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
</svg>`;
close.onclick=function(){
    main.remove();
}
sub.appendChild(close);


    var smallmain = document.createElement("div");
    smallmain.setAttribute('class','smallmain');
    sub.appendChild(smallmain);
    
    var smright = document.createElement("div");
    smright.setAttribute('class','smright');
    smallmain.appendChild(smright);

    var smleft = document.createElement("div");
    smleft.setAttribute('class','smleft');
    smallmain.appendChild(smleft);

    var dt = document.createElement("p");
    dt.setAttribute('class','dt');
    smleft.appendChild(dt);
    dt.innerHTML='Enter Your Details';

    var inp = document.createElement("input");
    inp.setAttribute('class','inp');
    inp.setAttribute('placeholder','Your Name');
    smleft.appendChild(inp);

    var inp2 = document.createElement("input");
    inp2.setAttribute('class','inp2');
    inp2.setAttribute('placeholder','Your Address');
    smleft.appendChild(inp2);

    var inp3 = document.createElement("button");
    inp3.setAttribute('class','inp3');
    smleft.appendChild(inp3);
    inp3.innerHTML='Buy';
    inp3.onclick=function(){
      main.remove();
    }

    var imgsub=document.createElement("img");
    imgsub.setAttribute('src',image)
    imgsub.setAttribute('class','imgsub');
    smright.appendChild(imgsub);

    var naam=document.createElement("p");
    naam.setAttribute('class','naam');
    var naams=document.createTextNode(productname);
    smright.appendChild(naam);
    naam.appendChild(naams);

    var cash=document.createElement("p");
    cash.setAttribute('class','cash');
    var cashes=document.createTextNode(price);
    smright.appendChild(cash);
    cash.appendChild(cashes);

    var mult = document.createElement("div");
    mult.setAttribute('class','mult');
    smright.appendChild(mult);

    // var bt1=document.createElement("button");
    // bt1.setAttribute('class','bt1');
    // mult.appendChild(bt1);
//     bt1.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-lg" viewBox="0 0 16 16">
//   <path fill-rule="evenodd" d="M2 8a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11A.5.5 0 0 1 2 8"/>
// </svg>`;

    // var decrement = document.createElement("div");
    // decrement.setAttribute('class','decrement');
    // smright.appendChild(decrement);

    let num=1
    let rate=price
    var bt1 = document.createElement("button");
    bt1.setAttribute('class','bt1');
    // bt1.innerHTML='-';
    // let num=1
    // let rate=price
    bt1.onclick=function(){
      if (num>1);
      num-=1;
      rate=price;
      bt2.innerHTML=num;
      // cash.innerHTML=rate;
      let pr=cash.innerHTML-rate
      cash.innerHTML=pr

    }
    
    bt1.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-lg" viewBox="0 0 16 16">
    <path fill-rule="evenodd" d="M2 8a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11A.5.5 0 0 1 2 8"/>
    </svg>`;
    mult.appendChild(bt1)
    

    var bt2=document.createElement("button");
    bt2.setAttribute('class','bt2');
    mult.appendChild(bt2);
    bt2.innerHTML='1'
    mult.appendChild(bt2)


    var bt3=document.createElement("button");
    bt3.setAttribute('class','bt3');

    bt3.onclick=function(){
      num+=1
      rate+=price
      bt2.innerHTML=num;
      cash.innerHTML=rate;
    }

    bt3.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus-lg" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"/>
</svg>`;
    mult.appendChild(bt3);




}