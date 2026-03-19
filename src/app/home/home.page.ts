import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import {Livro} from './livros.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})

export class HomePage {
    livros: Livro = {
      isbn:'1233', 
      titulo:'a floresta mágica', 
      sinopse:'mistério e escuridão', 
      num_paginas:'200',
      data_lancamento:'21/02/2019',
      autor:[
        {nome:'Gustavin', email:'gustlivros@gmail.com'}
      ], 
      categoria: [
        {nome:'mistério'}
      ], 
      editora:[
        {nome:'bilipin', email:'editolivros22'}
      ]
    }  
     


}
