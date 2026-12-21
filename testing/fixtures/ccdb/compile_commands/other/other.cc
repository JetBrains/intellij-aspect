// relative to the source, requires the source directory as include path if clangd maps the workspace
#include "other.h"

#ifndef OTHER_DEFINE
#error "OTHER_DEFINE is not defined"
#endif

int other() { return 0; }
