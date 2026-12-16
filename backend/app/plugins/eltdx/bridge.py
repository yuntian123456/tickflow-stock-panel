"""eltdx 插件可用性检测。

eltdx 是纯 Python 通达信在线行情客户端, import 成功且版本满足 provider 依赖即可用
(建连在首次请求时进行, 失败会由 provider 内部按 symbol 降级为日志告警)。
"""

from __future__ import annotations

import re

# provider 依赖 3.3.2 引入的 get_snapshots/finance_batch on_missing="skip" 参数。
_MIN_VERSION = (3, 3, 2)


def _version_tuple(value: object) -> tuple[int, ...]:
    parts: list[int] = []
    for item in str(value).split(".")[:3]:
        m = re.match(r"\d+", item)
        if not m:
            break
        parts.append(int(m.group()))
    return tuple(parts)


def availability() -> tuple[bool, str]:
    """返回 (是否可用, 原因)。不抛异常。"""
    try:
        import eltdx
    except ImportError:
        return False, "未安装 eltdx, 请点击「安装」或手动执行: pip install \"eltdx>=3.3.2\""

    version = getattr(eltdx, "__version__", "")
    parsed = _version_tuple(version)
    if parsed and parsed < _MIN_VERSION:
        return False, (
            f"eltdx 版本过低({version}), 需要 >=3.3.2; "
            "请重新安装: pip install -U \"eltdx>=3.3.2\""
        )
    return True, "ok"
