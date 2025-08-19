let num1=parseFloat(prompt("please enter first number"));
        let num2=parseFloat(prompt("please enter second number"));
        let operator=(prompt("please enter operator"));
        let Result=0;
        document.writeln("number1:" + num1 + "<br>");
        document.writeln("number2:" + num2 + "<br>");
        document.writeln("operator:" + operator + "<br>");

        if(operator=== "+"){
            let sum=num1+num2;
            document.writeln("sum:" + sum + "<br>");
        }else if(operator=== "-"){
            let difference=num1-num2;
            document.writeln("difference:" + difference + "<br>");
        }else if(operator=== "*"){
            let product=num1*num2;
            document.writeln("product:" + product + "<br>");
        }else if(operator=== "/"){
            let quotient=num1/num2;
            document.writeln("quotient:" + quotient + "<br>");
        }else{
            document.writeln("condition is not handled")
        }
