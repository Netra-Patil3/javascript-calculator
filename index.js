let buttons=document.querySelectorAll(".b");
let ans=document.querySelector(".ans");
let eql=document.querySelector(".o_eql");
let hist=document.querySelector(".history");
let h=document.querySelector(".h");
let flag=1;
let p;
let final_res;

for (const button of buttons) {
  button.addEventListener('click', function() {
    print_ans(button.innerText);
  });
}

function print_ans(a){
    if(flag==1){
        if(a=='+'||a=='-'||a=='*'||a=='/'){
            if(final_res==undefined){
                ans.innerText+=0;
                ans.innerText+=a;
            }else{
                ans.innerText+=a;
            }   
            flag=0
        }else if(a>=0 && a<=9){
            if(final_res!=undefined){
                ans.innerText="";
                ans.innerText+=a;
            }else{
                ans.innerText+=a;
            }
            flag=0;
        }else{
            ans.innerText="";
        }
        p=a
    }else{
        if((a=='+'||a=='-'||a=='*'||a=='/') && (p=='+'||p=='-'||p=='*'||p=='/')){
            ans.innerText = ans.innerText.slice(0,-1);
            ans.innerText+=a;

        }else if(a=="CE"){
            ans.innerText="";
            flag=1;
        }else{
            ans.innerText+=a;
        }
        p=a;
    }
}
function strtoinfix(str){
    let infix=str.split(/([+\-*/])/);
    return infix;
}
function infixToPosfix(infix){
    if(infix.at(-1)==""){
        infix.pop();
        infix.pop();
    }
    function precedence(o){
        if(o=='+'||o=='-')return 1;
        else return 2;
    }
    let postfix=[];
    let operater =[];
    for(let n of infix){
        if(n=='+'||n=='-'||n=='*'||n=='/'){
            let flag=1;
            while(flag){
                if(operater.length==0 || precedence(n)>precedence(operater)){
                    operater.push(n);
                    flag=0;
                }else{
                    postfix.push(operater.pop());
                }
            }
        }else{
            postfix.push(n);
        }
    }
    while(operater.length!=0){
        postfix.push(operater.pop());
    }
    console.log("infix = ",infix,
        "postfix = ",postfix
    );
    return postfix;
}
function postfixEvolution(postfix){
    let res=[];
    while(postfix.length!=0){
        n=postfix.shift();
        if(n=='+'||n=='-'||n=='*'||n=='/'){
            let b=Number(res.pop());
            let a=Number(res.pop());
            let c=0;
            switch(n){
                case '+':
                    c=a+b;
                    res.push(c);
                    break;
                case '-':
                    c=a-b;
                    res.push(c);
                    break;
                case '*':
                    c=a*b;
                    res.push(c);
                    break;
                case '/':
                    c=a/b;
                    res.push(c);
                    break;
            }
        }else{
            res.push(n);
        }
        console.log("n = ",n,"res = ",res);
    }
    console.log("result = ",res);
    return res.shift();
}
function histry(s,a){
    let newDiv=document.createElement("div");
    newDiv.classList.add("h");
    newDiv.innerHTML=
    `<p>${s}=${a}</p>
    <img src="delete.png">
    `;
    hist.prepend(newDiv);
}
function calculation(){
    let str = ans.innerText;
    final_res = postfixEvolution(infixToPosfix(strtoinfix(str)));
    str=ans.innerText;
    ans.innerText=final_res;
    flag=1;
    histry(str,final_res);
}

eql.addEventListener("click",function(){
    calculation();
})


