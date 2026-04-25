export class Motor {
    public merk: string;
    public warna: string;
    private ccmesin: number;

    constructor(merk: string, warna: string, ccmsin: number ) {
    
        this.merk = merk;
        this.warna = warna;
        this.ccmesin = ccmsin;
    
    }

    public nyalakanmesin(): void {
        console.log(`mesin : ${this.merk} warna ${this.warna}`)
    }

    public cc(): void {
        console.log(`mesin motor ini berkapasitas ${this.ccmesin}`)
    }
}