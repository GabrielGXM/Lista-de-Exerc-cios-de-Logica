const ConverterParaFarenheit = (celsius) => {
    let fahrenheit = (9  *  celsius  +  160) / 5
    return fahrenheit;
}

const ConverterParaCelsius = (fahrenheit) => {
    let celsius = (fahrenheit  -  32)  *  5  /  9;
    return celsius;
}

const Main = () => {
    let celsius = 39;
    let fahrenheit = 60;

    let valorConvertidoF = ConverterParaFarenheit(celsius);
    console.log(` O valor de ${celsius} graus celsius em fahrenheit é ${valorConvertidoF}.`)

    let valorConvertidoC = ConverterParaCelsius(fahrenheit);
    console.log(` O valor de ${fahrenheit} graus fahrenheit em celsius é ${valorConvertidoC}.`)
}

Main();