module

public import EpsNetsAnalysis.Transversals.Remaining.Boxes

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap

structure Cell where
  vertices : List Z3
  low : ℤ
  high : ℤ
  deriving DecidableEq

def Represents (C : Cell) (u : V) (r : ℝ) :=
  Span (C.vertices.map point) u ∧ 0 ≤ C.low ∧ (C.low:ℝ) ≤ r ∧ r ≤ C.high ∧ 0 < r

-- 横向正负两侧分别向外舍入。单向覆盖仅在整个格的纵向坐标非负时使用斜边。
def lower (m : Bool) (B : Box) : ℤ :=
  if m = true ∨ 0 ≤ B.2.1.1 then
    max 0 (1000*B.1.1 + (if 0 ≤ B.2.1.1 then 1732 else 1733)*B.2.1.1)
  else 0

def boundCheck (C : List Z3) (H : ℤ) : Bool :=
  decide (0 ≤ H) && C.all (fun p => decide (1000000*zdot p p ≤ H*H))

def upper (m : Bool) (B : Box) (H : ℤ) : ℤ :=
  if m && boundCheck (corners B) H then min (2000*B.1.2) H else 2000*B.1.2

def cell (m : Bool) (B : Box) (H : ℤ) : Cell :=
  ⟨corners B,lower m B,upper m B H⟩

variable {B : Box} {m : Bool} {p : V} {r : ℝ}

theorem floor_ok (u : within B p) (ray : Ray m p r) :
    0 ≤ lower m B ∧ (lower m B : ℝ) ≤ r := by
  unfold lower
  split
  · rename_i test
    refine ⟨le_max_left _ _,?_⟩
    rw [Int.cast_max,Int.cast_zero]
    refine max_le ray.1.le ?_
    have y := u.2.1.1
    have x := u.1.1
    have e : m = true ∨ 0 ≤ p 1 := by
      rcases test with h|h
      · exact Or.inl h
      · exact Or.inr (le_trans (by exact_mod_cast h : (0:ℝ) ≤ B.2.1.1) y)
    have b := mul_le_mul_of_nonneg_left y root_pos.le
    apply le_trans _ (ray.2.2.2 e)
    split
    · rename_i h
      have g : (0:ℝ) ≤ B.2.1.1 := by exact_mod_cast h
      push_cast
      linarith only [x,b,mul_le_mul_of_nonneg_right root_range.1 g]
    · rename_i h
      have g : (B.2.1.1:ℝ) ≤ 0 := by exact_mod_cast (not_le.mp h).le
      push_cast
      linarith only [x,b,mul_le_mul_of_nonpos_right root_range.2 g]
  · simp [ray.1.le]

theorem ceil_ok (u : within B p) (ray : Ray m p r) (H : ℤ) :
    r ≤ (upper m B H : ℝ) := by
  have hx : r ≤ ((2000*B.1.2 : ℤ):ℝ) := by
    push_cast
    linarith only [u.1.2,ray.2.1]
  unfold upper
  split
  · rename_i t
    rw [Bool.and_eq_true,boundCheck,Bool.and_eq_true,decide_eq_true_eq] at t
    rw [Int.cast_min]
    refine le_min hx ((ray.2.2.1 t.1).trans ?_)
    have nh : (0:ℝ) ≤ H := by exact_mod_cast t.2.1
    have h : ‖p‖ ≤ H / (1000:ℝ) := by
      apply hull u _ (norm_limit _)
      intro q mq
      obtain ⟨x,hx,rfl⟩ := List.mem_map.mp mq
      have s : (1000000:ℤ)*zdot x x ≤ H*H :=
        of_decide_eq_true (List.all_eq_true.mp t.2.2 x hx)
      have v : 1000000*(zdot x x:ℝ) ≤ (H:ℝ)*H := by exact_mod_cast s
      apply le_of_sq_le_sq _ (by positivity)
      rw [real_sq]
      linarith only [v]
    linarith only [h]
  · exact hx

theorem represents (u : within B p) (ray : Ray m p r) (H : ℤ) :
    Represents (cell m B H) p r :=
  ⟨hull u,(floor_ok u ray).1,(floor_ok u ray).2,ceil_ok u ray H,ray.1⟩

def keep (c : Cell) := if 0 < c.high ∧ c.low ≤ c.high then [c] else []

theorem kept {c : Cell} (h : Represents c p r) : c ∈ keep c := by
  obtain ⟨_,_,a,b,d⟩ := h
  have x : 0 < c.high := by exact_mod_cast d.trans_le b
  have y : c.low ≤ c.high := by exact_mod_cast a.trans b
  rw [keep,ite_eq_left ⟨x,y⟩]
  exact List.mem_singleton_self _

end EpsNets3D.Transversals.GreedyCap
