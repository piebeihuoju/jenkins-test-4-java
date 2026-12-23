package example;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.Test;

class HelloWorldTest {
    @Test void usesDefaultForBlankInput() {
        assertEquals("Hello, World!", HelloWorld.greet("  "));
    }

    @Test void normalizesWhitespace() {
        assertEquals("Hello, Flowline CI!", HelloWorld.greet(" Flowline   CI "));
    }

    @Test void preservesUnicode() {
        assertEquals("Hello, 流水线!", HelloWorld.greet("流水线"));
    }
}
