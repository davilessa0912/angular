export enum TipoContato{
    AMIGO = 'amigo(a)',
    IFRN = 'IFRN',
    TRABALHO = ' Trabalho',
    FAMILIA = 'Familia',
    OUTRO = ' outro'
}
export class Contato{
    nome: string = ''
    telefone: string = ''
    email: string = ''
    aniversario: Date = ''
    tipo: TipoContato = ''

    contructor(){
        this.nome = '',
        this.aniversario = new Date()
        this.email = '',
        this.telefone = '',
        this.tipo = TipoContato.AMIGO
    }
}