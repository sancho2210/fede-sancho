function saludar(){
    let name= document.getElementById("name").value;
    document.getElementById("salida").innerHTML=`alo ${name}`;

    
}    
function suma(){
    let  num1= Number(document.getElementById("num1").value);
     let num2= Number(document.getElementById("num2").value);
    document.getElementById("salida1").innerHTML=`la suma es ${num1+num2}`;
}

function compar(){
    let  num= Number(document.getElementById("num").value);
    if (num>10)
    document.getElementById("salida2").innerHTML=`tu numero es mayor a 10`;
    else
        document.getElementById("salida2").innerHTML=`tu numero es menor a 10`;
} 

function par(){
    let  parnum= Number(document.getElementById("parnum").value);
    if (parnum %2 ==0)
    document.getElementById("salida3").innerHTML=`tu numero es par`;
    else
        document.getElementById("salida3").innerHTML=`tu numero es impar`;
} 

function promedionot(){
    let  n1= Number(document.getElementById("promedio1").value);
    let  n2= Number(document.getElementById("promedio2").value);
    let  n3= Number(document.getElementById("promedio3").value);
    let prome = Number (n1+n2+n3)/3;
    document.getElementById("salida4").innerHTML=`el promedio es${prome}`;
}
function nota(){
    let  notaa= Number(document.getElementById("not").value);
    if (notaa>=7)
    document.getElementById("salida5").innerHTML=`aprobado`;
    else
        document.getElementById("salida5").innerHTML=`desaprobado`;
} 

function comparar(){
    let  nu1= Number(document.getElementById("numerocom1").value);
     let  nu2= Number(document.getElementById("numerocom2").value);
    if (nu1>nu2)
    document.getElementById("salida6").innerHTML=`el numero mas grande es${nu1}`;
    else
        document.getElementById("salida6").innerHTML=`el numero mas grande es${nu2}`;
 
} 
function positivo(){
    let  nu1= Number(document.getElementById("nume1").value);
    if (nu1>=0)
    document.getElementById("salida7").innerHTML=`el numero es positivo`;
    else
        document.getElementById("salida7").innerHTML=`el numero  es negativo`;
 
} 
function igualo(){
    let  nu1= Number(document.getElementById("igual1").value);
     let  nu2= Number(document.getElementById("igual2").value);
    if (nu1==nu2)
    document.getElementById("salida8").innerHTML=`el numero es igual`;
    else
        document.getElementById("salida8").innerHTML=`el numero  es distinto`;
 
} 
function mayor(){
    let  nu1= Number(document.getElementById("precio").value);
    if (nu1>=1000)
    document.getElementById("salida9").innerHTML=`el precio es mayor 1000`;
    else
    document.getElementById("salida9").innerHTML=`el precio es menor 1000`;
 
} 
function votar(){
    let  nu1= Number(document.getElementById("ed").value);
    if (nu1>=16)
    document.getElementById("salida10").innerHTML=`ya tenes edad para votar`;
    else
    document.getElementById("salida10").innerHTML=`no podes votar `;
 
} 
function mult(){
    let  nu1= Number(document.getElementById("multi1").value);
     let  nu2= Number(document.getElementById("multi2").value);
    let result= nu1*nu2
    
    document.getElementById("salida11").innerHTML=`el resultado  es ${result}`;

} 
function ano(){
    let  nu1= Number(document.getElementById("anar").value);
    
    let result= 2026-nu1
    
    document.getElementById("salida12").innerHTML=`el resultado  es ${result}`;

} 

