class Car{
    constructor(x,y,width,height,controlType,maxSpeed=3){
        this.x = x;
        this.y = y;
        // x,y are coordinates of the center of the car
        this.width = width;
        this.height = height;
        // width and height are dimensions of the car

        this.speed = 0;
        this.sideSpeed = 0;
        this.acceleration = 0.2;
        this.maxSpeed = maxSpeed;
        this.friction = 0.02;
        this.driftSpeed = 2;
        this.driftAcceleration = 0.1;

        this.useBrain = controlType == "AI"; 

        this.damage = false;
        if (controlType!= "DUMMY"){
            this.sensor = new Sensor(this);
            this.brain = new NeuralNetwork(
                [this.sensor.rayCount,6,4]
            );
        }


        this.controls = new Controls(controlType);
    }

    update(roadBorders, traffic){
        if(!this.damage){
            this.#move();
            this.polygon = this.#createPolygon();
            this.damage = this.#assessDamage(roadBorders, traffic);
        }
        if(this.sensor){
            this.sensor.update(roadBorders,traffic);
            const offsets = this.sensor.readings.map(
                s=>s==null?0:1-s.offset
            );
            const outputs = NeuralNetwork.feedForward(offsets,this.brain);

            if(this.useBrain){
                this.controls.forward = outputs[0];
                this.controls.left = outputs[1];
                this.controls.right = outputs[2];
                this.controls.reverse = outputs[3];

            }
        }
    }

    #assessDamage(roadBorders, traffic){
        for(let i=0; i<roadBorders.length; i++){
            // Implementation for assessing damage
            if (polysIntersect(this.polygon, roadBorders[i])){
                return true;
            }
        }
        for(let i=0; i<traffic.length; i++){
            // Implementation for assessing damage
            if (polysIntersect(this.polygon, traffic[i].polygon)){
                return true;
            }
        }
        return false;
    }

    #createPolygon(){
        const points = [];
        //in a case of rectangle, rad is half of the diagonal
        //rad is basical the distance from centre to any point
        const rad = Math.hypot(this.width,this.height)/2;
        //alpha is the angle of height of an edge of a polygon with rad
        const alpha = Math.atan2(this.width,this.height);
        points.push({
            x:this.x - Math.sin(-alpha)*rad, 
            y:this.y - Math.cos(-alpha)*rad
        });
        points.push({
            x:this.x - Math.sin(alpha)*rad,
            y:this.y - Math.cos(alpha)*rad
        });
        points.push({
            x:this.x - Math.sin(Math.PI-alpha)*rad,
            y:this.y - Math.cos(Math.PI-alpha)*rad
        });
        points.push({
            x:this.x - Math.sin(Math.PI+alpha)*rad,
            y:this.y - Math.cos(Math.PI+alpha)*rad
        });
        return points;
    }

    #move(){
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

    }

    draw(ctx, colour){
        if (this.damage){
            ctx.fillStyle = "gray";
        }
        else{
            ctx.fillStyle = colour;
        }
        ctx.beginPath();
        ctx.moveTo(this.polygon[0].x,this.polygon[0].y);
        for (let i = 1; i<this.polygon.length; i++){
            ctx.lineTo(this.polygon[i].x, this.polygon[i].y);
        }
    
        /*
        ctx.rect( //you need to provide coordinates of the top left corner of the rectangle
            this.x-this.width/2,
            this.y-this.height/2, //y decreases as we go up
            this.width,
            this.height
        );
        */
        ctx.fill();

        if(this.sensor){
            this.sensor.draw(ctx);
        }
    }
}