-- 第四世代亲密度训练。通过骑车移动累积步数。
function mode_friendship()
    local function stop(reason)
        clear_all_inputs()
        abort("亲密度训练已停止：" .. reason .. "。要恢复键盘操作，请切换到手动模式并重新加载 Lua。")
    end
    local function integer(value, fallback, low, high)
        if value == nil then value = fallback end
        local n = tonumber(value)
        if not n or n ~= math.floor(n) or n < low or n > high then
            stop("队伍位置或目标亲密度超出范围")
        end
        return n
    end
    local slot = integer(config.friendship_slot, 1, 1, 6)
    local target = integer(config.friendship_target, 220, 1, 255)
    local routes = {
        HG = {name="Route 34", x=358, low=390, high=410},
        SS = {name="Route 34", x=358, low=390, high=410},
        D = {name="Solaceon Town", x=562, low=650, high=670},
        P = {name="Solaceon Town", x=562, low=650, high=670},
        PL = {name="Solaceon Town", x=562, low=650, high=670}
    }
    local route = routes[_ROM.version]
    if not route then stop("此任务支持《钻石／珍珠／白金》和《心金／魂银》") end
    local function on_lane()
        return game_state.map_name == route.name
            and type(game_state.trainer_x) == "number" and type(game_state.trainer_z) == "number"
            and math.floor(game_state.trainer_x) == route.x
            and math.floor(game_state.trainer_z) >= route.low
            and math.floor(game_state.trainer_z) <= route.high
    end
    if not game_state.in_game or game_state.in_battle then stop("请先进入地图并退出战斗") end
    local mon = party[slot]
    if not mon or mon.isEgg or type(mon.friendship) ~= "number" then
        stop("目标队伍位置为空、是蛋或无法读取")
    end
    local pid = mon.pid
    if mon.friendship >= target then stop("已经达到目标（当前 " .. mon.friendship .. "）") end
    -- 使用培育屋直道的一小段，由玩家先定位并骑上车。
    if not on_lane() then
        local place = route.name == "Route 34" and "34 号道路" or "随意镇"
        stop("请到" .. place .. "培育屋旁的直道，X=" .. route.x .. "，Z=" .. route.low .. "–" .. route.high .. "（可在面板查看坐标）")
    end
    if mbyte(pointers.bike) ~= 1 then stop("请先骑上自行车") end
    local map = game_state.map_header
    -- 提前掉头，给已开始的骑行动作留出缓冲。
    local turn_low, turn_high = route.low + 2, route.high - 2
    local destination = game_state.trainer_z < (route.low + route.high)/2 and route.high or route.low
    local previous = game_state.trainer_z
    local stationary, elapsed, unchanged = 0, 0, 0
    local obstacle_z = nil
    local value = mon.friendship
    print("亲密度：队伍位置 " .. slot .. "，PID=" .. tostring(pid) .. "，" .. value .. "/" .. target)
    clear_all_inputs()
    while true do
        if config.mode ~= "friendship" then stop("面板已切换任务") end
        if tonumber(config.friendship_slot or 1) ~= slot or tonumber(config.friendship_target or 220) ~= target then
            stop("设置已更改，请重新加载 Lua")
        end
        if not game_state.in_game or game_state.in_battle or mbyte(pointers.battle_indicator) == 0x41
            or mbyte(pointers.battle_indicator) == 0x97 or mbyte(pointers.battle_indicator) == 0xC0 then
            stop("进入战斗或地图操作被中断")
        end
        if game_state.map_header ~= map or not on_lane() then
            stop("离开骑行范围，地图=" .. tostring(game_state.map_name)
                .. " (" .. tostring(game_state.map_header) .. "), X=" .. tostring(game_state.trainer_x)
                .. ", Z=" .. tostring(game_state.trainer_z))
        end
        if mbyte(pointers.bike) ~= 1 then stop("已离开自行车") end
        mon = party[slot]
        if not mon or mon.isEgg or mon.pid ~= pid or type(mon.friendship) ~= "number" then
            stop("目标宝可梦已变更或无法读取")
        end
        if mon.friendship >= target then stop("已达到目标 " .. mon.friendship .. "/" .. target) end
        if mon.friendship < value then stop("亲密度下降，请检查游戏状态") end
        if mon.friendship ~= value then
            value, unchanged = mon.friendship, 0
            print("亲密度：" .. value .. "/" .. target)
        end
        local z = math.floor(game_state.trainer_z)
        if destination == route.high and game_state.trainer_z >= turn_high then
            destination = route.low
        elseif destination == route.low and game_state.trainer_z <= turn_low then
            destination = route.high
        end
        if z == previous then stationary = stationary + 1 else stationary = 0 end
        previous = z
        if obstacle_z and math.abs(z - obstacle_z) >= 4 then obstacle_z = nil end
        elapsed, unchanged = elapsed + 1, unchanged + 1
        if stationary >= 60 then
            -- 遇到障碍时沿直道掉头。
            if obstacle_z and math.abs(z - obstacle_z) < 4 then
                stop("无法移动，两个方向都受阻或可骑行路段太短")
            end
            obstacle_z = z
            destination = destination == route.high and route.low or route.high
            stationary = 0
            clear_all_inputs()
            print("亲密度：Z=" .. z .. " 处有障碍，正在掉头")
        end
        if unchanged >= 108000 then stop("游戏内 30 分钟未增加亲密度") end
        if elapsed >= 432000 then stop("已达到游戏内 2 小时的运行上限") end
        -- 每次只按住一个方向键。
        release_button(destination > z and "Up" or "Down")
        input[(_EMU == "DeSmuME") and (destination > z and "down" or "up")
            or (destination > z and "Down" or "Up")] = true
        joypad.set(input)
        process_frame()
    end
end
