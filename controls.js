class Controls{
    constructor(controlType){
        this.forward = false;
        this.left = false;
        this.right = false;
        this.reverse = false;

        switch(controlType){
            case "KEYS":
                this.#addKeyboardListeners();
                break;
            case "DUMMY":
                this.reverse = true;
                break;
        }
        // '#' is for private method
    }

    #addKeyboardListeners(){
        document.onkeydown = (event) => {
            switch(event.key){
                case "ArrowLeft":
                    this.left = true;
                    break;
                case "ArrowRight":
                    this.right = true;
                    break;
                case "ArrowUp":
                    this.forward = true;
                    break;
                case "ArrowDown":
                    this.reverse = true;
                    break;
            }
            // console.table(this); to check on console on browser if this is working
        }

        document.onkeyup = (event) => {
            switch(event.key){
                case "ArrowLeft":
                    this.left = false;
                    break;
                case "ArrowRight":
                    this.right = false;
                    break;
                case "ArrowUp":
                    this.forward = false;
                    break;
                case "ArrowDown":
                    this.reverse = false;
                    break;
            }
            //console.table(this);
        }

    }

}