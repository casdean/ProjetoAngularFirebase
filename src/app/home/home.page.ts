import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  projeto: any[] = [
    {descricao: "tomar banho",local: "chuveiro", hora_inicio: "19:00", hora_final: "22:50", status: "em progresso"},
    {descricao: "molhar as plantas",local: "casa", hora_inicio: "19:00", hora_final: "22:50", status: "em espera"},
    {descricao: "fazer bolo",local: "cozinha", hora_inicio: "19:00", hora_final: "22:50", status: "concluido"},
    {descricao: "comer",local: "cozinha", hora_inicio: "19:00", hora_final: "22:50", status: "em progresso"},
  ];

}
