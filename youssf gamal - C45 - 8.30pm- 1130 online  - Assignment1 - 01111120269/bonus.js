
var createCounter = function(init) {
    
};
var createCounter = function(init) {
    this.current = init;
    this.original = init;
    
    return {
        increment: function() {
            return ++this.current;
        }.bind(this),
        decrement: function() {
            return --this.current;
        }.bind(this),
        reset: function() {
            this.current = this.original;
            return this.current;
        }.bind(this)
    };
};

const counter = createCounter(5);
console.log(counter.increment()); 
console.log(counter.reset());     
console.log(counter.decrement()); 
