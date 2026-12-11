/**
 * DOM Translate Shield
 * Protects React from crashes caused by Google Translate or browser extension DOM manipulations
 * (e.g. Failed to execute 'removeChild' on 'Node', Failed to execute 'insertBefore' on 'Node').
 */
export function initDOMTranslateShield() {
  if (typeof window === 'undefined' || typeof Node !== 'function' || !Node.prototype) {
    return;
  }

  // Prevent multiple monkey-patches
  if (Node.prototype.__domShieldActive) {
    return;
  }
  Node.prototype.__domShieldActive = true;

  // Shield Node.prototype.removeChild
  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function (child) {
    if (child && child.parentNode !== this) {
      if (console && console.warn) {
        console.warn('React removeChild DOM mismatch bypassed (Google Translate protection)');
      }
      return child;
    }
    return originalRemoveChild.apply(this, arguments);
  };

  // Shield Node.prototype.insertBefore
  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function (newNode, referenceNode) {
    if (referenceNode && referenceNode.parentNode !== this) {
      if (console && console.warn) {
        console.warn('React insertBefore DOM mismatch bypassed (Google Translate protection)');
      }
      return newNode;
    }
    return originalInsertBefore.apply(this, arguments);
  };
}

// Auto-initialize immediately upon import
initDOMTranslateShield();
