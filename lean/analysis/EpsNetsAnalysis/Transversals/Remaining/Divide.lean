module

public import EpsNetsAnalysis.Transversals.Remaining.Search

@[expose] public section
namespace EpsNets3D.Transversals.Window

-- 将长证书切成子树，子树的入口由父节点唯一决定，无须外部缓存状态。
def Closed (xs : List Link) (s : State) :=
  ∀ U, All U 0 xs → OK U s → count U 135 ≤ 48

theorem close_tree {xs : List Link} {s : State} (t : Tree) (h : replay xs t s = true) :
    Closed xs s :=
  fun _ hv hs => check_tree hv hs t h

theorem branch {xs : List Link} {s : State} (i j : ℕ) (lt : i < 135 ∧ j < 135)
    (a : Closed xs (pick xs (pick xs s i) j))
    (b : Closed xs (deny s i j)) : Closed xs s := by
  intro U hv hs
  by_cases e : U i = true ∧ U j = true
  · exact a U hv (positive hv (positive hv hs lt.1 e.1) lt.2 e.2)
  · exact b U hv (negative hs lt.1 lt.2 (fun x y => e ⟨x,y⟩))

end EpsNets3D.Transversals.Window
