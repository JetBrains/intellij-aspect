#include "lib.h"
#include "other/other.h"

#ifndef OTHER_DEFINE
#error "OTHER_DEFINE is not defined"
#endif

int main() { return lib() + other(); }
