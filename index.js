let buttons=document.querySelectorAll(".b")
let ans=document.querySelector(".ans")
let eql=document.querySelector(".o_eql")
let flag = 1
let n1,o,n2,r
for (const button of buttons) {
  button.addEventListener('click', function() {
    print_ans(button.innerText)
  });
}

function print_ans(a){
    temp=a
    if(flag==1){
        if(temp>=0 || temp<=9){
            if(n1==undefined){
                ans.innerText=""
                n1 = temp
            }else{
                n1 = n1 + temp
            }
            ans.innerText +=a
        }else if(temp =='+'|| temp =='-'|| temp=='*'|| temp=='/'){
            if(o==undefined){
                if(n1==undefined){
                    ans.innerText=""
                    if(r==undefined){
                        n1=0
                    }else{
                        n1=r
                    }
                    ans.innerText +=n1
                }
                ans.innerText +=a
                o=temp
                flag=2
            }
        }else{
            ans.innerText = ""
            reset()
        }
    }else{
        if(n2==undefined){
                n2 = temp
        }else{
            n2 = n2 + temp
        }
        ans.innerText +=a
    }
}

function calculation(){
    console.log( n1,o,n2)
    a=Number(n1)
    b=Number(n2)
    let c
    switch(o){
        case '+':
            c=a+b
            ans.innerText=c
            break
        case '-':
            c=a-b
            ans.innerText=c
            break
        case '*':
            c=a*b
            ans.innerText=c
            break
        case '/':
            c=a/b
            ans.innerText=c
            break
    }
    r=c
    reset()
}
function reset() {
    n1 = undefined;
    o = undefined;
    n2 = undefined;
    flag = 1;
}

eql.addEventListener("click",function(){
    calculation()
})


