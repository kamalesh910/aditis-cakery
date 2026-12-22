(function () {
    const originalLog = console.log;
    const originalWarn = console.warn;
    const originalError = console.error;

    function sendLog(level, args) {
        const message = Array.from(args)
            .map(arg => {
                try {
                    return typeof arg === "object"
                        ? JSON.stringify(arg)
                        : String(arg);
                } catch {
                    return "[Unserializable]";
                }
            })
            .join(" ");

        fetch("/api/log", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ level, message })
        }).catch(() => {});
    }

    console.log = function (...args) {
        originalLog.apply(console, args);
        sendLog("INFO", args);
    };

    console.warn = function (...args) {
        originalWarn.apply(console, args);
        sendLog("WARN", args);
    };

    console.error = function (...args) {
        originalError.apply(console, args);
        sendLog("ERROR", args);
    };
})();