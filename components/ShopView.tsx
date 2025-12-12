import React, { useState } from 'react';
import { ShopItem, PlayerState, AutoSettings } from '../types';
import { BoltIcon, CurrencyDollarIcon, SparklesIcon, ShoppingCartIcon, ShieldCheckIcon, RocketLaunchIcon, ArrowsRightLeftIcon } from '@heroicons/react/24/solid';
import { formatCurrency } from '../utils';

interface ShopViewProps {
  items: ShopItem[];
  player: PlayerState;
  autoSettings: AutoSettings;
  onBuy: (item: ShopItem, amount: number) => void;
  onToggleAutoBuy: (itemId: string) => void;
  onExchangeGoldToRuby: (goldAmount: number) => void;
}

const EXCHANGE_RATE = 200000; // 20만 골드 = 1루비

const ItemCard = ({ item, player, autoSettings, onBuy, onToggleAutoBuy }: { item: ShopItem, player: PlayerState, autoSettings: AutoSettings, onBuy: (item: ShopItem, amount: number) => void, onToggleAutoBuy: (itemId: string) => void }) => {
  const price = item.price;
  const currency = item.currency === 'GOLD' ? player.gold : player.ruby;
  const canAfford1 = currency >= price;
  const canAfford10 = currency >= price * 10;

  const isAutoBuyTarget = autoSettings.isAutoBuying && autoSettings.targetBuyId === item.id;
  const isSword = item.type === 'SWORD';
  const isConsumable = item.type === 'CONSUMABLE';
  const isUpgrade = item.type === 'UPGRADE';

  // Calculate cost per second for auto-buy
  const costPerSecond = isAutoBuyTarget ? (price / (autoSettings.buySpeed / 1000)).toFixed(1) : 0;

  let displayName = item.name;
  if (item.id === 'up_auto_enhance') displayName += ` (Lv.${autoSettings.enhanceSpeedLevel})`;
  if (item.id === 'up_auto_buy') displayName += ` (Lv.${autoSettings.buySpeedLevel})`;
  if (item.id === 'up_parallel_enhance') displayName += ` (x${autoSettings.concurrentEnhanceLevel})`;

  return (
    <div className="relative bg-slate-900 border border-white/5 rounded-2xl p-4 flex flex-col justify-between group hover:border-white/20 transition-all hover:-translate-y-1 shadow-lg">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${isSword ? 'bg-blue-500/10 text-blue-400' : isConsumable ? 'bg-green-500/10 text-green-400' : 'bg-purple-500/10 text-purple-400'}`}>
          {isSword ? <SparklesIcon className="w-6 h-6"/> : isConsumable ? <ShieldCheckIcon className="w-6 h-6"/> : <BoltIcon className="w-6 h-6"/>}
        </div>
        {(item.type === 'SWORD' || item.type === 'CONSUMABLE') && item.price > 0 && (
          <div className="flex flex-col items-end gap-1">
            <button
              onClick={() => onToggleAutoBuy(item.id)}
              className={`text-[10px] px-2 py-1 rounded-full border transition-all font-bold tracking-wider uppercase ${
                isAutoBuyTarget ? 'bg-green-500 text-black border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse' : 'border-white/20 text-white/30 hover:text-white hover:border-white'
              }`}
            >
              {isAutoBuyTarget ? 'Auto Buy ON' : 'Auto Buy'}
            </button>
            {isAutoBuyTarget && (
              <div className="text-[9px] text-green-400 font-bold bg-green-500/10 px-2 py-0.5 rounded border border-green-500/30">
                -{costPerSecond} {item.currency === 'GOLD' ? 'G' : 'R'}/s
              </div>
            )}
          </div>
        )}
        {item.id === 'up_parallel_enhance' && (
          <div className="bg-orange-500/20 text-orange-400 text-[10px] font-bold px-2 py-1 rounded border border-orange-500 animate-pulse">
            HOT
          </div>
        )}
      </div>

      <div className="mb-6">
        <h3 className="text-white font-bold text-lg leading-tight mb-1">{displayName}</h3>
        <p className="text-slate-500 text-xs h-8 line-clamp-2">{item.desc}</p>
      </div>

      <div className="space-y-2">
        <button
          onClick={() => onBuy(item, 1)}
          disabled={!canAfford1}
          className={`w-full py-3 rounded-xl font-bold text-sm flex flex-col items-center justify-center transition-all active:scale-95 ${
            canAfford1
              ? (item.currency === 'RUBY' ? 'bg-rose-600 hover:bg-rose-500 text-white' : 'bg-yellow-500 hover:bg-yellow-400 text-black')
              : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5'
          }`}
        >
          <span>{item.currency === 'GOLD' ? formatCurrency(price) : price.toLocaleString()}</span>
          <span className="text-[10px] uppercase opacity-70">{item.currency}</span>
        </button>

        {!isUpgrade && (
          <button
            onClick={() => onBuy(item, 10)}
            disabled={!canAfford10}
            className={`w-full py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 border ${
              canAfford10
                ? (item.currency === 'RUBY' ? 'border-rose-500 text-rose-400 hover:bg-rose-500/10' : 'border-yellow-500 text-yellow-400 hover:bg-yellow-500/10')
                : 'border-white/5 text-slate-600 cursor-not-allowed'
            }`}
          >
            <ShoppingCartIcon className="w-3 h-3"/>
            <span>10개 구매 ({item.currency === 'GOLD' ? formatCurrency(price * 10) : (price * 10).toLocaleString()})</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default function ShopView({ items, player, autoSettings, onBuy, onToggleAutoBuy, onExchangeGoldToRuby }: ShopViewProps) {
  const [activeTab, setActiveTab] = useState<'weapon' | 'consumable' | 'upgrade' | 'exchange'>('weapon');
  const [exchangeAmount, setExchangeAmount] = useState(1);

  const maxRubyCanExchange = Math.floor(player.gold / EXCHANGE_RATE);
  const goldCost = exchangeAmount * EXCHANGE_RATE;
  const canExchange = player.gold >= goldCost && exchangeAmount > 0;

  const weaponItems = items.filter(i => i.type === 'SWORD');
  const consumableItems = items.filter(i => i.type === 'CONSUMABLE');
  const upgradeItems = items.filter(i => i.type === 'UPGRADE');

  return (
    <div className="flex-1 bg-slate-950 flex flex-col overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-600/10 blur-[100px] pointer-events-none"></div>

      {/* Header */}
      <div className="p-6 pb-0 relative z-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <CurrencyDollarIcon className="w-8 h-8 text-yellow-500"/>
              MARKET
          </h2>
          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1 rounded-full border border-white/10">
              <ShieldCheckIcon className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-slate-300">보유 주문서: <span className="text-white font-bold">{player.protectionScrolls || 0}</span>장</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-white/10 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab('weapon')}
            className={`px-4 py-3 font-bold transition-all relative whitespace-nowrap ${
              activeTab === 'weapon'
                ? 'text-white'
                : 'text-slate-500 hover:text-white'
            }`}
          >
            <ShoppingCartIcon className="w-4 h-4 inline-block mr-1" />
            무기
            {activeTab === 'weapon' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('consumable')}
            className={`px-4 py-3 font-bold transition-all relative whitespace-nowrap ${
              activeTab === 'consumable'
                ? 'text-white'
                : 'text-slate-500 hover:text-white'
            }`}
          >
            <ShieldCheckIcon className="w-4 h-4 inline-block mr-1" />
            소비품
            {activeTab === 'consumable' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('upgrade')}
            className={`px-4 py-3 font-bold transition-all relative whitespace-nowrap ${
              activeTab === 'upgrade'
                ? 'text-white'
                : 'text-slate-500 hover:text-white'
            }`}
          >
            <RocketLaunchIcon className="w-4 h-4 inline-block mr-1" />
            업그레이드
            {activeTab === 'upgrade' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('exchange')}
            className={`px-4 py-3 font-bold transition-all relative whitespace-nowrap ${
              activeTab === 'exchange'
                ? 'text-white'
                : 'text-slate-500 hover:text-white'
            }`}
          >
            <ArrowsRightLeftIcon className="w-4 h-4 inline-block mr-1" />
            교환소
            {activeTab === 'exchange' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-500"></div>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'weapon' ? (
          // WEAPON TAB
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {weaponItems.map(item => (
              <ItemCard key={item.id} item={item} player={player} autoSettings={autoSettings} onBuy={onBuy} onToggleAutoBuy={onToggleAutoBuy} />
            ))}
          </div>
        ) : activeTab === 'consumable' ? (
          // CONSUMABLE TAB
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {consumableItems.map(item => (
              <ItemCard key={item.id} item={item} player={player} autoSettings={autoSettings} onBuy={onBuy} onToggleAutoBuy={onToggleAutoBuy} />
            ))}
          </div>
        ) : activeTab === 'upgrade' ? (
          // UPGRADE TAB
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upgradeItems.map(item => (
              <ItemCard key={item.id} item={item} player={player} autoSettings={autoSettings} onBuy={onBuy} onToggleAutoBuy={onToggleAutoBuy} />
            ))}
          </div>
        ) : (
          // EXCHANGE TAB
          <div className="max-w-2xl mx-auto">
            <div className="bg-slate-900 border border-white/10 rounded-2xl p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-black text-white mb-2">골드 → 루비 교환</h3>
                <p className="text-slate-400 text-sm">골드를 루비로 교환할 수 있습니다</p>
              </div>

              {/* Exchange Rate Display */}
              <div className="bg-slate-950 border border-white/5 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-center gap-4 text-lg font-bold">
                  <div className="flex items-center gap-2">
                    <CurrencyDollarIcon className="w-6 h-6 text-yellow-500" />
                    <span className="text-yellow-400">{formatCurrency(EXCHANGE_RATE)}</span>
                  </div>
                  <ArrowsRightLeftIcon className="w-6 h-6 text-slate-500" />
                  <div className="flex items-center gap-2">
                    <SparklesIcon className="w-6 h-6 text-rose-500" />
                    <span className="text-rose-400">1 루비</span>
                  </div>
                </div>
              </div>

              {/* Current Balance */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
                  <div className="text-xs text-yellow-500 mb-1">보유 골드</div>
                  <div className="text-2xl font-black text-yellow-400">{formatCurrency(player.gold)}</div>
                </div>
                <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4">
                  <div className="text-xs text-rose-500 mb-1">보유 루비</div>
                  <div className="text-2xl font-black text-rose-400">{player.ruby.toLocaleString()}</div>
                </div>
              </div>

              {/* Exchange Amount Input */}
              <div className="mb-6">
                <label className="text-sm text-slate-400 mb-2 block">교환할 루비 수량</label>
                <div className="flex gap-2 mb-2">
                  <button
                    onClick={() => setExchangeAmount(Math.max(1, exchangeAmount - 1))}
                    className="bg-slate-800 hover:bg-slate-700 text-white w-12 h-12 rounded-lg font-bold text-xl"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={exchangeAmount}
                    onChange={(e) => setExchangeAmount(Math.max(1, parseInt(e.target.value) || 1))}
                    className="flex-1 bg-slate-950 border border-white/10 rounded-lg px-4 text-white text-center text-2xl font-bold focus:outline-none focus:border-rose-500"
                    min="1"
                  />
                  <button
                    onClick={() => setExchangeAmount(exchangeAmount + 1)}
                    className="bg-slate-800 hover:bg-slate-700 text-white w-12 h-12 rounded-lg font-bold text-xl"
                  >
                    +
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setExchangeAmount(Math.floor(maxRubyCanExchange * 0.25))}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg text-xs font-bold"
                  >
                    25%
                  </button>
                  <button
                    onClick={() => setExchangeAmount(Math.floor(maxRubyCanExchange * 0.5))}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg text-xs font-bold"
                  >
                    50%
                  </button>
                  <button
                    onClick={() => setExchangeAmount(Math.floor(maxRubyCanExchange * 0.75))}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg text-xs font-bold"
                  >
                    75%
                  </button>
                  <button
                    onClick={() => setExchangeAmount(maxRubyCanExchange)}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg text-xs font-bold"
                  >
                    최대
                  </button>
                </div>
              </div>

              {/* Exchange Summary */}
              <div className="bg-slate-950 border border-white/5 rounded-xl p-4 mb-6 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">소모 골드</span>
                  <span className="text-yellow-400 font-bold">{formatCurrency(goldCost)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">획득 루비</span>
                  <span className="text-rose-400 font-bold">{exchangeAmount} 루비</span>
                </div>
                <div className="border-t border-white/5 pt-2 flex justify-between">
                  <span className="text-slate-300 font-bold">교환 후 보유</span>
                  <div className="text-right">
                    <div className="text-yellow-400 text-xs">{formatCurrency(player.gold - goldCost)} 골드</div>
                    <div className="text-rose-400 text-xs">{(player.ruby + exchangeAmount).toLocaleString()} 루비</div>
                  </div>
                </div>
              </div>

              {/* Exchange Button */}
              <button
                onClick={() => {
                  if (canExchange) {
                    onExchangeGoldToRuby(goldCost);
                    setExchangeAmount(1);
                  }
                }}
                disabled={!canExchange}
                className={`w-full py-4 rounded-xl font-black text-lg transition-all active:scale-95 ${
                  canExchange
                    ? 'bg-gradient-to-r from-yellow-500 to-rose-500 hover:from-yellow-400 hover:to-rose-400 text-white shadow-lg'
                    : 'bg-slate-800 text-slate-600 cursor-not-allowed'
                }`}
              >
                {canExchange ? '교환하기' : maxRubyCanExchange === 0 ? '골드가 부족합니다' : '교환 불가'}
              </button>

              {maxRubyCanExchange > 0 && (
                <div className="text-center text-xs text-slate-500 mt-4">
                  최대 {maxRubyCanExchange.toLocaleString()}루비까지 교환 가능
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
