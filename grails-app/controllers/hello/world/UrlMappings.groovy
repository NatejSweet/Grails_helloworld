package hello.world

class UrlMappings {
    static mappings = {
        "/$controller/$action?/$id?(.$format)?"{
            constraints {
                // apply constraints here
            }
        }

        "/"(view:"/index")
        "500"(view:'/error')
        "404"(view:'/notFound')
        "/number/increment"(controller: "number", action: "increment")
        "/number/decrement"(controller: "number", action: "decrement")
        "/number/clear"(controller: "number", action:"clear")
        "/number/save"(controller: "number", action:"save")
        "/number/delete/$id"(controller: "number", action: "delete")
    }
}
