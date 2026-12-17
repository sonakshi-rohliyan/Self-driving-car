class Car{
    constructor(x,y,width,height){
        this.x = x;
        this.y = y;
        // x,y are coordinates of the center of the car
        this.width = width;
        this.height = height;
        // width and height are dimensions of the car

        this.speed = 0;
        this.sideSpeed = 0;
        this.acceleration = 0.2;
        this.maxSpeed = 3;
        this.friction = 0.02;
        this.driftSpeed = 2;
        this.driftAcceleration = 0.1;

        this.sensor = new Sensor(this);

        this.controls = new Controls();
    }

    update(){
        if(this.controls.forward){
            this.speed += this.acceleration;
        }
        if(this.controls.reverse){
            this.speed -= this.acceleration;
        }

        if(this.speed > this.maxSpeed){
            this.speed = this.maxSpeed;
        }
        if (this.speed < -this.maxSpeed){
            this.speed = -this.maxSpeed;
        }
        if (this.speed >0){
            this.speed -= this.friction;
        }
        if (this.speed <0){
            this.speed += this.friction;
        }
        if (Math.abs(this.speed) < this.friction){
            this.speed = 0;
        }
                
        
        if(this.controls.left){
            this.sideSpeed += this.driftAcceleration;
        }
        if(this.controls.right){
            this.sideSpeed -= this.driftAcceleration;
        }

        if(this.sideSpeed > this.driftSpeed){
            this.sideSpeed = this.driftSpeed;
        }
        if (this.sideSpeed < -this.driftSpeed){
            this.sideSpeed = -this.driftSpeed;
        }
        if (this.sideSpeed >0){
            this.sideSpeed -= this.friction;
        }
        if (this.sideSpeed <0){
            this.sideSpeed += this.friction;
        }
        if (Math.abs(this.sideSpeed) < this.friction){
            this.sideSpeed = 0;
        }


        this.y -= this.speed;
        this.x -= this.sideSpeed;

        this.sensor.update();
    }

    draw(ctx){
        ctx.beginPath();
        ctx.rect( //you need to provide coordinates of the top left corner of the rectangle
            this.x-this.width/2,
            this.y-this.height/2, //y decreases as we go up
            this.width,
            this.height
        );
        ctx.fill();
        this.sensor.draw(ctx);
    }
}