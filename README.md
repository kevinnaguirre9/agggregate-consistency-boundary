# Aggregate Consistency Boundary

Reference: [Aggregate Design: Using Invariants as a Guide](https://youtu.be/64ngP-aUYPc?si=f_38YwAJCII2XYZB)


# Install dependencies

    docker run -it --rm -v ${PWD}:/app -w /app node:20.13.1-alpine3.20 sh

    npm install

# Executing tests

Run all tests

    npm test

Running a specific test
    
    npm test -- -t "CannotPickupWithoutArriving"