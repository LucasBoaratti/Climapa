// Interface com os objetos relacionados a lua
interface IconeLua {
    descricao: string,
}

export function obterFaseLua(fase: number): IconeLua {
    if (fase < 0.03 || fase >= 0.97) {
        return {
            descricao: "🌑 Lua nova",
        }
    }

    if (fase < 0.22) {
        return {
            descricao: "🌒 Lua crescente",
        }
    }

    if (fase < 0.28) {
        return {
            descricao: "🌓 Quarto crescente",
        }
    }

    if (fase < 0.47) {
        return {
            descricao: "🌔 Gibosa crescente",
        }
    }

    if (fase < 0.53) {
        return {
            descricao: "🌕 Lua cheia",
        }
    }

    if (fase < 0.72) {
        return {
            descricao: "🌖 Gibosa minguante",
        }
    }

    if (fase < 0.78) {
        return {
            descricao: "🌗 Quarto minguante",
        }
    }

    return {
        descricao: "🌘 Lua minguante",
    }
}