const expressionContainer = document.querySelector('main>section>h3')
const resultContainer = document.querySelector('main>section>h2')
const calculatorButtons = document.querySelectorAll('main>article>h3')

let expression = ''
let result = ''

calculatorButtons.forEach((element) => {
    element.addEventListener('click' , () => {
        let content = element.innerHTML
        if (content == 'CE') {
            expression = ''
            result = ''
            expressionContainer.innerHTML = expression
            resultContainer.innerHTML = result
        }
        else if (content == 'C') {
            expression = expression.slice(0, expression.length - 1)
            expressionContainer.innerHTML = expression 
        }
        else if (content == '=') {
            result = eval(expression)
            resultContainer.innerHTML = result
        }
        else if (content == 'X') {
            expression = expression + "*"
            expressionContainer.innerHTML = expression
        }
        else {
            expression = expression + content
            expressionContainer.innerHTML = expression
        }
    })
})