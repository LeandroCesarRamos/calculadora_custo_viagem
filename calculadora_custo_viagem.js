/* Exercício 1 - Aula 4
Crie uma classe para representar carros.
Os carros possuem uma marca, uma cor e um gasto médio de combustível por Kilómetro rodado.
Crie um método que dado a quantidade de quilómetros e o preço do combustível nos dê o valor gasto em reais para realizar este percurso.

Dica: Use o construtor para inicializar as propriedades do carro.
*/

const kmRodados = 100; // Quilômetros rodados
const precoCombustivel = 5.79; // Preço do combustível por litro

class Carro { // Definição da Classe Carro
    marca; // Marca do carro
    modelo; // Modelo do carro
    cor; // Cor do carro
    consumo; // Consumo médio de combustível por Km
    calcularCusto; // Custo da viagem

    constructor(marca, modelo, cor, consumo) { // Construtor da classe
        this.marca = marca; // Atribui a marca do carro
        this.modelo = modelo; // Atribui o modelo do carro
        this.cor = cor; // Atribui a cor do carro
        this.consumo = consumo; // Atribui o consumo médio de combustível por Km
        this.calcularCusto = (kmRodados / consumo) * precoCombustivel; // Atribui o cálculo do custo da viagem
        }

descrever() {
    console.log(`Marca: ${this.marca} | Modelo: ${this.modelo} | Cor: ${this.cor} | Consumo: ${this.consumo} Km/litro | Custo da Viagem: R$ ${this.calcularCusto.toFixed(2)}`); // Método para descrever o carro
}
}

const carro1 = new Carro('Toyota', 'Corolla', 'Prata', 7); // Cria uma nova instância da classe Carro1
const carro2 = new Carro('Honda', 'Civic', 'Preto', 6); // Cria uma nova instância da classe Carro2

carro1.descrever(); // Chama o método descrever da instância carro1
carro2.descrever(); // Chama o método descrever da instância carro2