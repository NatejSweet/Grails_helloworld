import grails.converters.JSON
class NumberController {

    def index() {
        if (session.numbers == null){
            session.numbers = []
        }
        if (session.number == null) {
            session.number = 0
        }
        return {}
    }

    def increment() {
        session.number = (session.number ?: 0) + 1
        render([count: session.number] as grails.converters.JSON)
    }

    def decrement() {
        session.number = (session.number ?: 0) - 1
        render([count: session.number] as grails.converters.JSON)
    }

    def clear() {
        session.number = 0
        render([count: session.number] as grails.converters.JSON)
    }

    def save(){
        if (!session.numbers || session.numbers == null) {
            session.numbers = []
        }
        session.numbers.push(session.number)
        render([numbers: session.numbers] as grails.converters.JSON)
    }

    def delete(Long id){
        session.numbers.remove(id.intValue())
        render([numbers: session.numbers] as grails.converters.JSON)
    }
}