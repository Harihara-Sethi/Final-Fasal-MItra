import { n as __toESM } from "../_runtime.mjs";
import { i as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as GovtSchemesPage } from "./schemes-BjOeCGBL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/help-CGytTEkW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HelpRedirect() {
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		navigate({ to: "/farmer/schemes" }).catch(() => {});
	}, [navigate]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GovtSchemesPage, {});
}
//#endregion
export { HelpRedirect as component };
