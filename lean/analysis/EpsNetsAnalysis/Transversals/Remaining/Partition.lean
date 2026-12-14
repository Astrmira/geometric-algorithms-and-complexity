module

public import EpsNetsAnalysis.Transversals.Remaining.Envelope

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap

inductive Partition where
  | finish (H : ℤ)
  | cut (j : ℕ) (k : ℤ) (small large : Partition)

def half (s : Interval) (k : ℤ) (right : Bool) : Interval :=
  if right then (k,s.2) else (s.1,k)

def halve (B : Box) (j : ℕ) (k : ℤ) (right : Bool) : Box :=
  match j with
  | 0 => (half B.1 k right,B.2)
  | 1 => (B.1,half B.2.1 k right,B.2.2)
  | _ => (B.1,B.2.1,half B.2.2 k right)

def subdivide (m : Bool) : Partition → Box → List Cell
  | .finish H, B => keep (cell m B H)
  | .cut j k small large, B =>
    subdivide m small (halve B j k false) ++ subdivide m large (halve B j k true)

variable {B : Box} {p : V} {r : ℝ} {m : Bool}

theorem halve_cover (j : ℕ) (k : ℤ) (w : within B p) :
    within (halve B j k false) p ∨ within (halve B j k true) p := by
  obtain ⟨x,y,z⟩ := w
  match j with
  | 0 =>
    rcases le_total (p 0) (k:ℝ) with a|a
    · exact .inl ⟨⟨x.1,a⟩,y,z⟩
    · exact .inr ⟨⟨a,x.2⟩,y,z⟩
  | 1 =>
    rcases le_total (p 1) (k:ℝ) with a|a
    · exact .inl ⟨x,⟨y.1,a⟩,z⟩
    · exact .inr ⟨x,⟨a,y.2⟩,z⟩
  | _+2 =>
    rcases le_total (p 2) (k:ℝ) with a|a
    · exact .inl ⟨x,y,z.1,a⟩
    · exact .inr ⟨x,y,a,z.2⟩

def covered (C : List Cell) (p : V) (r : ℝ) := ∃ c ∈ C, Represents c p r

theorem covered_append {A B : List Cell} :
    covered (A++B) p r ↔ covered A p r ∨ covered B p r := by
  simp only [covered,List.mem_append]
  grind

theorem partition_cover (tree : Partition) (w : within B p) (ray : Ray m p r) :
    covered (subdivide m tree B) p r := by
  induction tree generalizing B with
  | finish H =>
    have h := represents w ray H
    exact ⟨_,kept h,h⟩
  | cut j k s l ih ig =>
    rw [subdivide,covered_append]
    exact (halve_cover j k w).imp ih ig

-- 正侧第一面、负侧第二面和第三轴的两面覆盖所有允许方向。
def east : Box := ((32,32),(-32,32),(-32,32))
def south : Box := ((0,32),(-32,-32),(-32,32))
def down : Box := ((0,32),(-32,32),(-32,-32))
def up : Box := ((0,32),(-32,32),(32,32))

abbrev Scheme := Partition × Partition × Partition × Partition

def regions (m : Bool) (t : Scheme) :=
  subdivide m t.1 east ++ subdivide m t.2.1 south ++
  subdivide m t.2.2.1 down ++ subdivide m t.2.2.2 up

theorem cover (t : Scheme) (s : Surface p) (ray : Ray m p r) :
    covered (regions m t) p r := by
  obtain ⟨a,b,c,d,e,f,g⟩ := s
  rw [regions,covered_append,covered_append,covered_append]
  rcases g with g|g|g|g
  · left; left; left
    apply partition_cover _ _ ray
    norm_num [east,within,between]
    exact ⟨⟨g.ge,b⟩,⟨c,d⟩,e,f⟩
  · left; left; right
    apply partition_cover _ _ ray
    norm_num [south,within,between]
    exact ⟨⟨a,b⟩,⟨c,g.le⟩,e,f⟩
  · left; right
    apply partition_cover _ _ ray
    norm_num [down,within,between]
    exact ⟨⟨a,b⟩,⟨c,d⟩,e,g.le⟩
  · right
    apply partition_cover _ _ ray
    norm_num [up,within,between]
    exact ⟨⟨a,b⟩,⟨c,d⟩,g.ge,f⟩

end EpsNets3D.Transversals.GreedyCap
