class Livro {
  constructor(titulo, autor, ano, genero) {
    if (titulo == "") {
      console.log(`O gênero precisa ser conter um valor válido.`);
      return false;
    }

    if (autor == "") {
      console.log(`O gênero precisa ser conter um valor válido.`);
      return false;
    }

    if (ano <= 0) {
      console.log(`O ano precisa ser conter um valor válido.`);
      return false;
    }

    if (genero == "") {
      console.log(`O gênero precisa ser conter um valor válido.`);
      return false;
    }

    this.titulo = titulo;
    this.autor = autor;
    this.ano = ano;
    this.genero = genero;
  }

  apresentarLivro() {
    if (!this.titulo || !this.autor || !this.ano || !this.genero) {
      return `Os dados do livro estão incompletos.`;
    }

    return `Titulo: ${this.titulo}\nAutor: ${this.autor}\nAno de publicação: ${this.ano}\nGênero literário: ${this.genero}`;
  }
}

let livro1 = new Livro("1984", "George Orwell", 1949, "Épico");
let livro2 = new Livro("The Hobbit", "J.R.R Tolkien", 1937, "Fantasia");
let livro3 = new Livro(
  "Harry Potter e a Pedra Filosofal",
  "J.K. Rowling",
  1997,
  "Fantasia",
);

console.log(`Título do primeiro livro: ${livro1.titulo}\n`);
console.log(`Livro 1:\n${livro1.apresentarLivro()}\n`);
console.log(`Livro 2:\n${livro2.apresentarLivro()}\n`);
console.log(`Livro 3:\n${livro3.apresentarLivro()}\n`);

livro2.genero = "Aventura";
console.log(`Livro 2:\n${livro2.apresentarLivro()}\n`);

class Funcionario {
  constructor(nome, cargo, salario, horasTrabalhadas) {
    if (nome == "") {
      console.log(`O nome precisa conter um valor válido.`);
      return false;
    }

    if (cargo == "") {
      console.log(`O cargo precisa conter um valor válido.`);
      return false;
    }

    if (salario <= 0) {
      console.log(`O salario precisa conter um valor válido.`);
      return false;
    }

    if (horasTrabalhadas <= 0) {
      console.log(`O nome precisa conter um valor válido.`);
      return false;
    }

    this.nome = nome;
    this.cargo = cargo;
    this.salario = salario;
    this.horasTrabalhadas = horasTrabalhadas;
  }

  mostrarDados() {
    if (!this.nome || !this.cargo || !this.salario || !this.horasTrabalhadas) {
      return `Os dados do funcionário estão incompletos.`;
    }

    return `Nome: ${this.nome}\nCargo: ${this.cargo}\nSalário: ${this.salario}\nHoras trabalhadas: ${this.horasTrabalhadas}\n`;
  }

  aumentarSalario(aumento) {
    if (aumento <= 0) {
      return `O aumento precisa ser real, ou seja, maior que 0%.`;
    }

    this.salario += this.salario * aumento;
  }
}

let funcionario1 = new Funcionario("Steve", "Construtor", 2000, 7);
let funcionario2 = new Funcionario("Alex", "Construtora", 1000, 3);

console.log(funcionario1.mostrarDados());
console.log(funcionario2.mostrarDados());

funcionario1.aumentarSalario(0.1);
funcionario2.aumentarSalario(0.15);


console.log(funcionario1.mostrarDados());
console.log(funcionario2.mostrarDados());

funcionario1.cargo = "Desenvolvedor"
funcionario1.mostrarDados()
class Jogo {
  constructor(nome, genero, plataforma, horasJogadas, nota) {
    if (nome == "") {
      console.log(`O NOME do jogo precisa conter um valor válido.`);
      return false;
    }

    if (genero == "") {
      console.log(`O GÊNERO do jogo precisa conter um valor válido.`);
      return false;
    }

    if (plataforma == "") {
      console.log(`A PLATAFORMA do jogo precisa conter um valor válido.`);
      return false;
    }

    if (horasJogadas <= 0) {
      console.log(`As HORAS JOGADAS devem conter APENAS NÚMEROS.`);
      return false;
    }

    if (nota <= 0 || nota > 10) {
      console.log(`A NOTA do jogo precisa ser um valor entre 1 e 10.`);
      return false;
    }

    this.nome = nome;
    this.genero = genero;
    this.plataforma = plataforma;
    this.horasJogadas = horasJogadas;
    this.nota = nota;
  }

  mostrarJogo() {
    if (
      !this.nome ||
      !this.genero ||
      !this.plataforma ||
      !this.horasJogadas ||
      !this.nota
    ) {
      return `Os dados do jogo estão incompletos`;
    }

    return `Nome: ${this.nome}\nGênero: ${this.genero}\nPlataforma: ${this.plataforma}\nHoras jogadas: ${this.horasJogadas}\nNota: ${this.nota}\n`;
  }

  registrarHoras(hora) {
    if (hora <= 0) {
      console.log("Para incrementar horas, o valor precisa ser maior que 0.");
      return false;
    }

    this.horasJogadas += hora;
  }

  avaliarJogo(novaNota) {
    if (novaNota <= 0 || novaNota > 10) {
      console.log(`A NOTA do jogo precisa ser um valor entre 1 e 10.`);
      return false;
    }

    this.nota = novaNota;
  }
}

let jogo1 = new Jogo("Elden Ring", "Souslike", "PC", 120, 10);
let jogo2 = new Jogo("Dark Souls", "Soulslike", "PC", 80, 9);
let jogo3 = new Jogo("Sonic Frontiers", "Mundo Aberto", "PC", 100, 8);

console.log(jogo1.mostrarJogo());
console.log(jogo2.mostrarJogo());
console.log(jogo2.mostrarJogo());

jogo1.registrarHoras(5);
jogo2.registrarHoras(12);
jogo1.avaliarJogo(9);
jogo2.avaliarJogo(11);

console.log(jogo1.mostrarJogo());
console.log(jogo2.mostrarJogo());
console.log(jogo2.mostrarJogo());

jogo3.registrarHoras(25);
console.log(jogo3.mostrarJogo());
