class Cursor extends PIXI.Sprite{
    constructor(texture, x = 0, y=0){
        super(texture);
        this.anchor.set(0.5,0.5);
        this.scale.set(0.3);
        this.x = x;
        this.y = y;
    }
}

class Moss extends PIXI.Sprite{
    constructor(texture, x = 0, y=0){
        super(texture);
        this.anchor.set(0.5,0.5);
        this.scale.set(Math.random() * 1.2-0.5 + 0.5);
        this.x = x;
        this.y = y;
    }
}

class Fish extends PIXI.Sprite{
    constructor(texture, x, y){
        super(texture);
        this.anchor.set(0.5,0.5);
        this.scale.set(Math.random() * 0.6-0.55 + 0.55);
        this.x = x;
        this.y = y;   
        this.speed = Math.random() * 30 + 5; 
        this.direction = Math.random() * Math.PI * 2; 
        this.boundsPadding = 75; 
    }

    update(dt) {
        
        this.x += Math.cos(this.direction) * this.speed * dt;
        this.y += Math.sin(this.direction) * this.speed * dt;
    
       
        if (this.x < this.boundsPadding || this.x > sceneWidth - this.boundsPadding) {
            this.direction = Math.PI - this.direction; 
        }
        if (this.y < this.boundsPadding || this.y > sceneHeight - this.boundsPadding) {
            this.direction = -this.direction; 
        }
    

        const angle = this.direction % (2 * Math.PI);
        const normalizedDirection = angle < 0 ? angle + 2 * Math.PI : angle;
    
        
        if (normalizedDirection > Math.PI / 2 && normalizedDirection < (3 * Math.PI) / 2) {
          
            this.scale.x = -Math.abs(this.scale.x); 
        } else {
            
            this.scale.x = Math.abs(this.scale.x); 
        }
        this.rotation = 0;
    }

    remove() {
        
        this.destroy(); 
    }
    
    
    
    
}