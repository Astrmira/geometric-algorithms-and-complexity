module

public import EpsNetsAnalysis.Transversals.Remaining.PathTable

@[expose] public section
namespace EpsNets3D.Transversals.Ternary
open Finset

abbrev Pattern := Label → Bool

def first (U : Pattern) (h : Fin 5) : Layer := fun z y x => U (address h x y z)
def last (U : Pattern) (h : Fin 5) : Layer := fun x y z => U (address h x y z)
def mid (U : Pattern) : Layer := fun z x y => U (address 2 x y z)

def Allowed (U : Pattern) :=
  Safe (first U 0) (first U 1) (mid U) (last U 4) (last U 3)

def nfree (U : Pattern) :=
  freeCount (first U 0) (first U 1) (mid U) (last U 4) (last U 3)

-- 只把命中而又未选的层计入可行路径。一次命中已选点便不能作为反例。
theorem avoids (U : Pattern) (x y z u v w s t : D) :
    (∀ i ∈ trace (queryOf x y z u v w s t), U i = true) ↔
    (s = 0 → first U 0 z y u = true) ∧ (u = x → first U 1 z y x = true) ∧
    (y = v → mid U z x y = true) ∧ (w = z → last U 3 x v z = true) ∧
    (t = 0 → last U 4 x v w = true) := by
  rw [images,forall_mem_image]
  simp only [mem_filter,mem_univ,true_and]
  constructor
  · intro h
    exact ⟨fun a => @h 0 (decide_eq_true a),fun a => @h 1 (decide_eq_true a),
      fun a => @h 2 (decide_eq_true a),fun a => @h 3 (decide_eq_true a),
      fun a => @h 4 (decide_eq_true a)⟩
  · rintro ⟨h0,h1,h2,h3,h4⟩ j p
    fin_cases j
    · exact h0 (of_decide_eq_true p)
    · exact h1 (of_decide_eq_true p)
    · exact h2 (of_decide_eq_true p)
    · exact h3 (of_decide_eq_true p)
    · exact h4 (of_decide_eq_true p)

private def toggle (a : Bool) : D := if a then 0 else 1

private theorem toggled (a : Bool) :
    (toggle a = 0 → a = true) ∧ step (toggle a) 0 = bit a := by
  cases a <;> decide

private theorem cap (s : D) (a : Bool) (h : s = 0 → a = true) : step s 0 ≤ bit a := by
  by_cases eq : s = 0
  · rw [h eq,eq]; exact le_rfl
  · simp [step,eq]

theorem routes (U : Pattern) :
    Allowed U ↔ ∀ q, (∀ i ∈ trace q, U i = true) → (trace q).card ≤ 2 := by
  constructor
  · intro h q
    obtain ⟨x,y,z,u,v,w,s,t,rfl⟩ := every_query q
    rw [avoids,count]
    rintro ⟨h0,h1,h2,h3,h4⟩
    have a := h x y z u v w h1 h2 h3
    have b := cap _ _ h0
    have c := cap _ _ h4
    unfold earned at a
    omega
  · intro h x y z u v w h1 h2 h3
    obtain ⟨h0,e0⟩ := toggled (first U 0 z y u)
    obtain ⟨h4,e4⟩ := toggled (last U 4 x v w)
    have a := h _ ((avoids U x y z u v w _ _).mpr ⟨h0,h1,h2,h3,h4⟩)
    rw [count,e0,e4] at a
    unfold earned
    omega

def marked (U : Pattern) := univ.filter fun i => U i = false

theorem hits_iff (U : Pattern) : Hits (marked U) ↔ Allowed U := by
  rw [routes]
  constructor
  · intro h q free
    by_contra! more
    obtain ⟨i,m,t⟩ := h q more
    have t' := (mem_filter.mp t).2
    rw [free i m] at t'
    contradiction
  · intro h q heavy
    by_contra! n
    have sm := h q (by
      intro i hi
      have nope := n i hi
      simpa [marked] using nope)
    omega

def omitted (S : Finset Label) : Pattern := fun i => decide (i ∉ S)

theorem recover (S : Finset Label) : marked (omitted S) = S := by
  ext i
  simp [omitted,marked]

end EpsNets3D.Transversals.Ternary
