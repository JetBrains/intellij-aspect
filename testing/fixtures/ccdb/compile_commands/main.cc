#include "lib.h"
#include "other/other.h"

#ifndef OTHER_DEFINE
#error "OTHER_DEFINE is not defined"
#endif

// only defined for lib.c, fails if clangd uses the command of lib.c instead of the command of this file
#ifdef LOCAL_DEFINE
#error "LOCAL_DEFINE is defined"
#endif

int main() { return lib() + other(); }
