import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { ILivro } from './acervo.interface';
import { Produto} from './produto.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})

      export class HomePage {

    produtos: Produto[] = [
      {
        preco: 2000,
        nome: "escova",
        origem: "brasil"
      },
      {
        preco: 2000,
        nome: "escova",
        origem: "brasil"
      },
      {
        preco: 2000,
        nome: "escova",
        origem: "brasil"
      }

      
    ]
    livros: ILivro[] = [
        {
            isbn: "123",
            titulo: "romeu e julieta",
            categoria: [
                { nome: "cientifico" },
                { nome: "romance" },
                { nome: "mistério" },
            ]
        },
        {
            isbn: "124",
            titulo: "dom casmurro",
            categoria: [
                { nome: "romance" },
                { nome: "drama" }
            ]
        },
        {
            isbn: "125",
            titulo: "o pequeno príncipe",
            categoria: [
                { nome: "fantasia" },
                { nome: "infantil" }
            ]
        },
        {
            isbn: "126",
            titulo: "harry potter e a pedra filosofal",
            categoria: [
                { nome: "fantasia" },
                { nome: "aventura" }
            ]
        },
        {
            isbn: "127",
            titulo: "a culpa é das estrelas",
            categoria: [
                { nome: "romance" },
                { nome: "drama" }
            ]
        },
        {
            isbn: "128",
            titulo: "o senhor dos anéis",
            categoria: [
                { nome: "fantasia" },
                { nome: "aventura" }
            ]
        },
        {
            isbn: "129",
            titulo: "1984",
            categoria: [
                { nome: "ficção científica" },
                { nome: "distopia" }
            ]
        },
        {
            isbn: "130",
            titulo: "admirável mundo novo",
            categoria: [
                { nome: "ficção científica" },
                { nome: "distopia" }
            ]
        },
        {
            isbn: "131",
            titulo: "it a coisa",
            categoria: [
                { nome: "terror" },
                { nome: "mistério" }
            ]
        },
        {
            isbn: "132",
            titulo: "o iluminado",
            categoria: [
                { nome: "terror" }
            ]
        },
        {
            isbn: "133",
            titulo: "a menina que roubava livros",
            categoria: [
                { nome: "drama" },
                { nome: "histórico" }
            ]
        },
        {
            isbn: "134",
            titulo: "jogos vorazes",
            categoria: [
                { nome: "aventura" },
                { nome: "distopia" }
            ]
        },
        {
            isbn: "135",
            titulo: "maze runner",
            categoria: [
                { nome: "aventura" },
                { nome: "ficção científica" }
            ]
        },
        {
            isbn: "136",
            titulo: "o código da vinci",
            categoria: [
                { nome: "mistério" },
                { nome: "suspense" }
            ]
        },
        {
            isbn: "137",
            titulo: "percy jackson e o ladrão de raios",
            categoria: [
                { nome: "fantasia" },
                { nome: "aventura" }
            ]
        },
        {
            isbn: "138",
            titulo: "crepúsculo",
            categoria: [
                { nome: "romance" },
                { nome: "fantasia" }
            ]
        },
        {
            isbn: "139",
            titulo: "dracula",
            categoria: [
                { nome: "terror" },
                { nome: "clássico" }
            ]
        },
        {
            isbn: "140",
            titulo: "frankenstein",
            categoria: [
                { nome: "terror" },
                { nome: "ficção científica" }
            ]
        },
        {
            isbn: "141",
            titulo: "orgulho e preconceito",
            categoria: [
                { nome: "romance" }
            ]
        },
        {
            isbn: "142",
            titulo: "os miseráveis",
            categoria: [
                { nome: "drama" },
                { nome: "histórico" }
            ]
        },
        {
            isbn: "143",
            titulo: "a revolução dos bichos",
            categoria: [
                { nome: "sátira" },
                { nome: "político" }
            ]
        }
    ]
}
