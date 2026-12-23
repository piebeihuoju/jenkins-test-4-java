package example;

import org.apache.commons.lang3.StringUtils;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class HelloWorld implements CommandLineRunner {
    public static void main(String[] args) {
        SpringApplication.run(HelloWorld.class, args);
    }

    static String greet(String name) {
        String recipient = StringUtils.normalizeSpace(name);
        return "Hello, " + (StringUtils.isBlank(recipient) ? "World" : recipient) + "!";
    }

    @Override
    public void run(String... args) {
        System.out.println(greet(args.length == 0 ? "" : args[0]));
    }
}
