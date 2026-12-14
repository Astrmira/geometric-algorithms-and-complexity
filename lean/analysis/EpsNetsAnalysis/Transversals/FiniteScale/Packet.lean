module

public import EpsNetsAnalysis.Transversals.FiniteScale.Circuit

@[expose] public section

namespace EpsNets3D.Transversals.FiniteScale
noncomputable section
open scoped Classical
open Finset

open FiniteBallTables BridgeWitness

/-- 局部编号只用于读取点，不要求检验表事先经过穷举或最小化。 -/
structure Packet where
  data : List IntPt3
  picked : List ℕ
  live : List ℕ
  k : ℕ
  cap : ℕ

def Packet.pt (P : Packet) (i a : ℕ) : IntPt3 :=
  move i (P.data[a]?.getD (0,0,0))

def Packet.skip (P : Packet) : List ℕ :=
  (List.range P.data.length).filter (fun a => decide (a ∉ P.picked))

def Packet.group (P : Packet) (i : ℕ) := P.data.map (move i)

def Packet.net (P : Packet) (i : ℕ) := P.picked.map (P.pt i)

def Packet.allPoints (P : Packet) (i : ℕ) : Prop :=
  (List.range P.data.length).map (P.pt i) = P.group i

def seen (B : ContinuousBall3 ℝ) (p : IntPt3) : Bool := decide (B.contains (embed p))

def Packet.touched (P : Packet) (B : ContinuousBall3 ℝ) (i : ℕ) :=
  P.skip.filter (fun a => seen B (P.pt i a))

def Packet.clear (P : Packet) (B : ContinuousBall3 ℝ) (i : ℕ) : Prop :=
  ∀ a ∈ P.picked, ¬B.contains (embed (P.pt i a))

theorem seen_iff (B : ContinuousBall3 ℝ) (p : IntPt3) :
    seen B p = true ↔ B.contains (embed p) := decide_eq_true_iff

theorem Packet.mem {P : Packet} {B : ContinuousBall3 ℝ} {i a : ℕ}
    (h : a ∈ P.touched B i) : B.contains (embed (P.pt i a)) :=
  (seen_iff B _).mp (List.mem_filter.mp h).2

theorem Packet.index {P : Packet} {B : ContinuousBall3 ℝ} {i a : ℕ}
    (h : a ∈ P.touched B i) : a ∈ P.skip := (List.mem_filter.mp h).1

theorem Packet.count {P : Packet} {B : ContinuousBall3 ℝ} {i : ℕ}
    (hp : P.allPoints i) (hg : P.clear B i) :
    ((P.group i).filter (seen B)).length = (P.touched B i).length := by
  rw [← show (List.range P.data.length).map (P.pt i) = P.group i from hp,
    List.filter_map,List.length_map,touched,skip,List.filter_filter]
  congr 1
  apply List.filter_congr
  intro a _
  by_cases m : a ∈ P.picked
  · simp [Function.comp,seen,hg a m,m]
  · simp [Function.comp,m]

/-- 首点来自本组或指定的另一组，其余四个编号都属于本组。 -/
structure Rule where
  a : ℕ
  b : ℕ
  c : ℕ
  d : ℕ
  e : ℕ
  mid : Bool

def Rule.applies (r : Rule) (far : Bool) (l : List ℕ) : Bool :=
  (far || l.contains r.a) && l.contains r.b && (!r.mid || l.contains r.c)

def Rule.guarded (r : Rule) (P : Packet) : Bool :=
  P.picked.contains r.d && P.picked.contains r.e && (r.mid || P.picked.contains r.c)

def Rule.geo (r : Rule) (P : Packet) (i : ℕ) (a : IntPt3) : Bool :=
  obstruction a (P.pt i r.b) (P.pt i r.c) (P.pt i r.d) (P.pt i r.e) r.mid

def tested (P : Packet) (l : List Rule) (far : Bool) (k : ℕ) : Bool :=
  l.all (fun r => r.guarded P) &&
  (P.skip.sublistsLen k).all (fun s => l.any (fun r => r.applies far s))

def reduced (P : Packet) (l : List Rule) : Bool :=
  P.skip.all (fun a => P.live.contains a || l.any (fun r => r.applies true [a]))

theorem blocked {P : Packet} {l : List Rule} {B : ContinuousBall3 ℝ} {i : ℕ} {far : Bool}
    {k : ℕ} (ht : tested P l far k = true) (hg : P.clear B i)
    (q : Rule → IntPt3)
    (hd : ∀ r ∈ l, r.geo P i (q r) = true)
    (hq : ∀ r ∈ l, (far=true ∨ r.a ∈ P.touched B i) → B.contains (embed (q r)))
    {s : List ℕ} (hs : s ⊆ P.touched B i)
    (h : l.any (fun r => r.applies far s) = true) : False := by
  obtain ⟨r,hr,ha⟩ := List.any_eq_true.mp h
  have ht' := List.all_eq_true.mp ((Bool.and_eq_true _ _).mp ht).1 r hr
  simp only [Rule.applies,Bool.and_eq_true,Bool.or_eq_true,List.contains_iff_mem,
    Bool.not_eq_true'] at ha
  simp only [Rule.guarded,Bool.and_eq_true,Bool.or_eq_true,List.contains_iff_mem] at ht'
  refine obstruct (hd r hr) B (hq r hr (ha.1.1.imp_right (fun m => hs m)))
    (Packet.mem (hs ha.1.2)) ?_ (hg _ ht'.1.1) (hg _ ht'.1.2)
  constructor
  · intro hc
    exact ht'.2.resolve_right (fun m => hg _ m hc)
  · intro m
    exact Packet.mem (hs (ha.2.resolve_left (by simp [m])))

theorem bounded {P : Packet} {l : List Rule} {B : ContinuousBall3 ℝ} {i : ℕ} {far : Bool}
    {k : ℕ} (ht : tested P l far k = true) (hg : P.clear B i)
    (q : Rule → IntPt3)
    (hd : ∀ r ∈ l, r.geo P i (q r) = true)
    (hq : ∀ r ∈ l, (far=true ∨ r.a ∈ P.touched B i) → B.contains (embed (q r))) :
    (P.touched B i).length < k := by
  by_contra! hn
  have hs : (P.touched B i).take k ∈ P.skip.sublistsLen k :=
    List.mem_sublistsLen.mpr ⟨(List.take_sublist k _).trans List.filter_sublist,
      by rw [List.length_take,min_eq_left hn]⟩
  exact blocked ht hg q hd hq (List.take_sublist k _).subset
    (List.all_eq_true.mp ((Bool.and_eq_true _ _).mp ht).2 _ hs)

theorem small_far {P : Packet} {l : List Rule} {B : ContinuousBall3 ℝ} {i : ℕ}
    (ht : tested P l true (P.cap+1) = true) (hl : reduced P l = true)
    (hg : P.clear B i) {q : IntPt3}
    (hd : ∀ r ∈ l, r.geo P i q = true) (hq : B.contains (embed q)) :
    (P.touched B i).length ≤ P.cap ∧ P.touched B i ⊆ P.live := by
  refine ⟨Nat.le_of_lt_succ (bounded ht hg (fun _ => q) hd (fun _ _ _ => hq)),?_⟩
  intro a m
  have h := List.all_eq_true.mp hl a (Packet.index m)
  exact List.contains_iff_mem.mp (((Bool.or_eq_true _ _).mp h).resolve_right fun ht' =>
    blocked ht hg (fun _ => q) hd (fun _ _ _ => hq)
      (show [a] ⊆ P.touched B i from by simpa using m) ht')

theorem near_bound {P : Packet} {l : List Rule} {B : ContinuousBall3 ℝ} {i : ℕ}
    (ht : tested P l false P.k = true) (hg : P.clear B i)
    (hd : l.all (fun r => r.geo P i (P.pt i r.a)) = true) :
    (P.touched B i).length < P.k :=
  bounded ht hg (fun r => P.pt i r.a) (List.all_eq_true.mp hd)
    (fun _ _ h => Packet.mem (h.resolve_left Bool.false_ne_true))

end
end EpsNets3D.Transversals.FiniteScale
