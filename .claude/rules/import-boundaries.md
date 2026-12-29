# Import boundaries

| Import relationship | Rule |
| --- | --- |
| Application → Modules | Allowed |
| Module → Shared | Allowed |
| Module → Infrastructure | Allowed |
| Module → Theme | Allowed |
| Shared → Module | Forbidden |
| Infrastructure → Module | Avoid |
| Module → Another module's internals | Avoid |
| Circular dependencies | Forbidden |

When cross-module communication is necessary, use the other module's explicit public interface.
