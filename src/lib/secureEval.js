export const createSecureSandbox = (code, context) => {
	const secureContext = {
	  ...context,
	};
	
	return new Function(...Object.keys(secureContext), 
	  `"use strict";
	   ${code}
	  `
	).bind(null, ...Object.values(secureContext));
  };
  
  export const evaluateComponent = (transpiledCode, context) => {
	const sandbox = createSecureSandbox(transpiledCode, context);
	return sandbox();
  };
  