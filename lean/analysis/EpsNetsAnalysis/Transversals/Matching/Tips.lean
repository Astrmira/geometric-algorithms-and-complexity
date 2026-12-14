module

public import EpsNetsAnalysis.Transversals.Matching.Short

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {A F : Graph I} {a b c i j k s t x y z : I}

namespace Matching

variable {M N : Matching A} {l : List I}


/-- 比较图只需是可用图的子图，不要求它含有所求出的匹配。 -/
structure Compare (M : Matching A) (F : Graph I) : Prop where
  loc : M.Local
  sub : ∀ i, F.adj i ⊆ A.adj i

def loose (M : Matching A) (F : Graph I) (x : I) :=
  (F.adj x).filter (fun s => M.p s = s)

def u (M : Matching A) (F : Graph I) (x : I) := (M.loose F x).card

theorem loose_iff : s ∈ M.loose F x ↔ s ∈ F.adj x ∧ M.p s = s := mem_filter

theorem exists_loose (h : 0 < M.u F x) :
    ∃ s, s ∈ F.adj x ∧ M.p s = s := by
  obtain ⟨s,m⟩ := card_pos.mp h
  exact ⟨s,loose_iff.mp m⟩

theorem Compare.lonely (C : Compare M F) (h : M.p s = s) : M.u F s = 0 := by
  by_contra! g
  obtain ⟨t,v,m⟩ := exists_loose (Nat.pos_of_ne_zero g)
  have d : s ≠ t := fun a => F.free s (a.symm ▸ v)
  exact C.loc s t [] (by simp) ⟨h,m,d,by simp,by simp,C.sub _ v⟩

theorem Compare.busy (C : Compare M F) (a : 0 < M.u F x) : M.p x ≠ x :=
  fun h => a.ne' (C.lonely h)

theorem Compare.partner (C : Compare M F) (a : 0 < M.u F (M.p x)) : M.p x ≠ x :=
  fun e => C.busy a (congrArg _ e)

/-- 若一端有至少两个不同自由邻居，另一端不能再有自由邻居。 -/
theorem Compare.other (C : Compare M F) (a : 2 ≤ M.u F x) : M.u F (M.p x) = 0 := by
  by_contra! n
  obtain ⟨t,e,w⟩ := exists_loose (Nat.pos_of_ne_zero n)
  obtain ⟨s,m,r⟩ := exists_mem_ne (s:=M.loose F x) a t
  obtain ⟨b,d⟩ := loose_iff.mp m
  exact no1 C.loc d w r (C.busy (show 0 < M.u F x by omega))
    (C.sub _ ((F.symm _ _).mp b)) (C.sub _ e)

structure Tip (M : Matching A) (F : Graph I) (y : I) : Prop where
  nil : M.u F y = 0
  pos : 0 < M.u F (M.p y)

def Heavy (M : Matching A) (F : Graph I) (y : I) : Prop := 2 ≤ M.u F (M.p y)

def support (M : Matching A) (F : Graph I) (x : I) :=
  (F.adj x).filter (M.Heavy F)

structure Boost (M : Matching A) (F : Graph I) (y : I) : Prop where
  nil : M.u F y = 0
  one : M.u F (M.p y) = 1
  many : 2 ≤ (M.support F (M.p y)).card

def Lit (M : Matching A) (F : Graph I) (y : I) := M.Heavy F y ∨ M.Boost F y

theorem Heavy.tip (h : M.Heavy F y) (C : Compare M F) : M.Tip F y :=
  ⟨by simpa using C.other h,lt_of_lt_of_le (by decide : 0 < 2) h⟩

theorem Boost.tip (h : M.Boost F y) : M.Tip F y :=
  ⟨h.nil,by rw [h.one]; decide⟩

theorem Lit.tip (h : M.Lit F y) (C : Compare M F) : M.Tip F y :=
  h.elim (fun a => a.tip C) Boost.tip

theorem Heavy.different (a : M.Heavy F x) (b : M.Boost F y) : x ≠ y := by
  rintro rfl
  unfold Heavy at a
  rw [b.one] at a
  omega

theorem Tip.busy (a : M.Tip F y) (C : Compare M F) : M.p y ≠ y := C.partner a.pos

theorem Tip.apart (a : M.Tip F y) (b : 0 < M.u F (M.p z)) (n : y ≠ z) :
    M.separate y z := by
  refine ⟨n,fun e => ?_⟩
  rw [← e,back,a.nil] at b
  exact Nat.lt_irrefl _ b

theorem Tip.pair (a : M.Tip F y) (b : M.Tip F z) (n : y ≠ z) :
    M.separate y z := a.apart b.pos n

theorem Heavy.escape (a : M.Heavy F y) (t : I) :
    ∃ s, s ∈ F.adj (M.p y) ∧ M.p s = s ∧ s ≠ t := by
  obtain ⟨s,m,n⟩ := exists_mem_ne (s:=M.loose F (M.p y)) a t
  exact ⟨s,(loose_iff.mp m).1,(loose_iff.mp m).2,n⟩

theorem Boost.root (a : M.Boost F y) (z : I) :
    ∃ k, k ∈ F.adj (M.p y) ∧ M.Heavy F k ∧ k ≠ z := by
  obtain ⟨k,m,n⟩ := exists_mem_ne a.many z
  exact ⟨k,(mem_filter.mp m).1,(mem_filter.mp m).2,n⟩
end Matching

end
end EpsNets3D.Transversals.NetGraph
