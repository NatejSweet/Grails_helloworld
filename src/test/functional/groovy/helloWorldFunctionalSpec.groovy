package com.example
import geb.spock.GebSpec

class CounterFunctionalSpec extends GebSpec {
    def setup() {
        go "/"
    }

    def "user can increment number"(){
        expect:
        $("#count").text() == "0"

        when:
        $("#incCountBtn").click()

        then:
        $("#count").text() == "1"

    }
    def "user can decrement number" (){
        expect:
        $("#count").text() == "0"

        when:
        $("#decCountBtn").click()

        then:
        $("#count").text() == "-1"

    }
    def "user can clear number" (){
        expect:
        $("#count").text() == "0"

        when:
        $("#incCountBtn").click()

        then:
        $("#count").text() == "1"

        when: 
        $("#clearCountBtn").click()

        then:
        $("#count").text() == "0"

    }
    def "user can save positive number"(){
        expect:
        $("#count").text() == "0"

        when:
        $("#incCountBtn").click()

        then:
        $("#count").text() == "1"

        when:
        $("#saveCountBtn").click()

        then:
        $("#savedNumbers li").size() == 1
        $("#savedNumbers li").text().contains("1")

    }
    def "user can save negative number"(){
        expect:
        $("#count").text() == "0"

        when:
        $("#decCountBtn").click()

        then:
        $("#count").text() == "-1"

        when:
        $("#saveCountBtn").click()

        then:
        $("#savedNumbers li").size() == 1
        $("#savedNumbers li").text().contains("-1")


    }
    def "user can save 0"(){
        expect:
        $("#count").text() == "0"

        when:
        $("#saveCountBtn").click()

        then:
        $("#savedNumbers li").size() == 1
        $("#savedNumbers li").text().contains("0")


    }
    def "user can delete number"(){
        expect:
        $("#count").text() == "0"

        when:
        $("#incCountBtn").click()

        then:
        $("#count").text() == "1"

        when:
        $("#saveCountBtn").click()

        then:
        $("#savedNumbers li").size() == 1
        $("#savedNumbers li").text().contains("1")

        when:
        $("#delBtn_0").click()

        then:
        $("#savedNumbers li").size() == 0


    }
}