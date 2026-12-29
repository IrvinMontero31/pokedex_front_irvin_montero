import { AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-confirmar',
  standalone: true,
  imports: [],
  templateUrl: './confirmar.component.html',
  styleUrl: './confirmar.component.css'
})
export class ConfirmarComponent implements AfterViewInit {
  @Input() mensaje = '';
  @Input() ocupado = false;
  @Output() aceptar = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  @ViewChild('ventana') ventana!: ElementRef<HTMLDialogElement>;

  ngAfterViewInit(): void {
    this.ventana.nativeElement.showModal();
  }
}