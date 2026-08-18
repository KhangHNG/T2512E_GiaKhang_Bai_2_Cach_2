export class Student {
    constructor(
        public studentId: string,
        public name: string,
        public gpa: number
    ) {}

    public getDetails(): string {
        return `[Mã SV: ${this.studentId}] - ${this.name} (GPA: ${this.gpa})`;
    }
}