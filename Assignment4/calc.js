function calculator(fn){
    const res = fn(20,10)
    console.log ("result -" + res)
}
calculator((n1, n2) => n1 + n2)
calculator((n1, n2) => n1 - n2)
calculator((n1, n2) => n1 * n2)
calculator((n1, n2) => n1 / n2)

