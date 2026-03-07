const PI = 3.14159

const CalVolumLata = (raio,altura) => {
    
    return PI * raio * raio * altura
}

const ImprimirCalc = () => {
    raio = 5
    altura = 7

    Volume = CalVolumLata(raio,altura)

    console.log(`A lata com Raio ${raio} e altura ${altura} possui ${Volume} de volume.`)
}

ImprimirCalc()