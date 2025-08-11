package hello.world

import grails.testing.mixin.integration.Integration
import grails.gorm.transactions.Rollback
import spock.lang.Specification
import controllers.NumberController

@Integration
@Rollback
class NumberControllerSpec extends Specification {

    NumberController numberController

    void "increment should increase the session.number and return JSON"() {
        when:
        def response = numberController.increment()

        then: 
        numberController.session.number == 1
        response.toString().contains('"count":1')
    
    }
}